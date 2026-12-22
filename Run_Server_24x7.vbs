' Silent 24x7 launcher for Chat Studio 2 MP4 Server + Global Tunnel (independent of Antigravity)
Dim fso, scriptDir, watchdogBat, tunnelBat, shell
Set fso = CreateObject("Scripting.FileSystemObject")
scriptDir = fso.GetParentFolderName(WScript.ScriptFullName)
watchdogBat = scriptDir & "\Server_Watchdog.bat"
tunnelBat = scriptDir & "\Tunnel_Watchdog.bat"

Set shell = CreateObject("WScript.Shell")
' WindowStyle 0 = hidden, False = do not wait (detached background processes)
shell.Run """" & watchdogBat & """", 0, False
shell.Run """" & tunnelBat & """", 0, False
