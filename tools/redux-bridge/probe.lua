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
