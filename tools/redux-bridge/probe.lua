local P = PCSX
local pad = P.SIO0.slots[1].pads[1]
local buttons = P.CONSTS.PAD.BUTTON
if ReduxProbe then ReduxProbe.stop(); ReduxProbe.listener:remove() end
local b = {tick=0, left=0}
ReduxProbe = b
function b.stop()
    if b.left > 0 then P.pauseEmulator() end
    b.left = 0
    if b.key then pad.clearOverride(b.key); b.key=nil end
end
b.listener = P.Events.createEventListener("GPU::Vsync", function()
    b.tick = b.tick + 1
    if b.observe then b.observe() end
    if b.left > 0 then
        if b.left == 1 then b.stop() else b.left = b.left - 1 end
    end
end)
P.WebServer.Handlers.probe = function(req)
    if req.method == "POST" or req.method == "HTTP_POST" then
        if req.body == "stop" then b.stop()
        else
            local name,n = req.body:match("^([A-Z0-9_]+) (%d+)$")
            n = tonumber(n)
            if not n or n<1 or n>600 or b.left>0 then return '{"error":"busy or invalid count"}' end
            if name ~= "NONE" then
                local k = buttons[name]
                if k == nil then return '{"error":"unknown button"}' end
                pad.setOverride(k)
                b.key = k
            end
            b.left = n
            P.resumeEmulator()
        end
    end
    local r = P.getRegisters()
    local g = {}
    for i=0,33 do g[i+1]=tostring(tonumber(r.GPR.r[i])) end
    return string.format('{"tick":%d,"left":%d,"pc":%u,"gpr":[%s]}',b.tick,b.left,tonumber(r.pc),table.concat(g,","))
end
P.WebServer.Handlers.probecaps = function()
    local gpu=P.GPU or {}
    return string.format('{"startDump":%s,"stopDump":%s}', tostring(gpu.startDump~=nil), tostring(gpu.stopDump~=nil))
end

-- Passive telemetry. Sampling never changes execution state or pad overrides.
local trace={rows={},remaining=0,offsets={}}
local function optional(fn)
    if not fn then return nil end
    local ok,value=pcall(fn)
    if ok then return value end
end
local function number(value)
    return value and tostring(tonumber(value)) or "null"
end
local function sample()
    local r=P.getRegisters()
    local g,ram={},{}
    for i=0,33 do g[i+1]=tostring(tonumber(r.GPR.r[i])) end
    if #trace.offsets>0 then
        local mem=P.getMemPtr()
        for i,addr in ipairs(trace.offsets) do ram[i]=tostring(tonumber(mem[addr])) end
    end
    local gpu=P.GPU or {}
    local fps=optional(gpu.getGuestFPS)
    local stats=optional(gpu.getOverdrawStats)
    return string.format('{"tick":%d,"pc":%u,"gpr":[%s],"bytes":[%s],"guestFPS":%s,"pixels":%s,"writes":%s}',
        b.tick,tonumber(r.pc),table.concat(g,","),table.concat(ram,","),number(fps),
        number(stats and stats.pixels),number(stats and stats.total))
end
function b.observe()
    if trace.remaining==0 then return end
    local ok,row=pcall(sample)
    if not ok then trace.failed=true;trace.remaining=0;return end
    trace.rows[#trace.rows+1]=row
    trace.remaining=trace.remaining-1
end
P.WebServer.Handlers.telemetry=function(req)
    if req.method=="POST" or req.method=="HTTP_POST" then
        if req.body=="cancel" then trace.remaining=0
        else
            if trace.remaining>0 then return '{"error":"trace busy"}' end
            local count,rest=req.body:match("^(%d+)([ %d]*)$")
            count=tonumber(count)
            if not count or count<1 or count>600 then return '{"error":"invalid duration"}' end
            local offsets={}
            for token in rest:gmatch("%d+") do
                local addr=tonumber(token)
                if addr>=2097152 or #offsets>=8 then return '{"error":"invalid RAM watch"}' end
                offsets[#offsets+1]=addr
            end
            trace={rows={},remaining=count,offsets=offsets}
        end
    end
    if trace.failed then return '{"error":"telemetry sample failed"}' end
    if trace.remaining>0 then return string.format('{"remaining":%d}',trace.remaining) end
    return '{"remaining":0,"rows":['..table.concat(trace.rows,",")..']}'
end

