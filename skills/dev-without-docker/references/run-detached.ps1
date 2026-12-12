<#
.SYNOPSIS
  Example: start a PowerShell script detached and hidden, print its PID, return at once (Windows PowerShell 5.1).

.DESCRIPTION
  Start-Process from an agent tool's shell lets the child inherit the shell's input/output handles; the tool call then
  returns only when the child ends. WMI process creation does not inherit handles. Without startup information WMI
  opens a visible console window, so it is hidden here (ShowWindow = 0). The started script writes its own output
  to a file; read progress from that file in short calls.

.EXAMPLE
  powershell -NoProfile -File run-detached.ps1 -File $env:TEMP\my-run.ps1 -WorkDir C:\path\to\repo
#>
param(
  [Parameter(Mandatory)][string]$File,
  [string]$WorkDir = (Get-Location).Path
)
$ErrorActionPreference = 'Stop'
$full = (Resolve-Path -LiteralPath $File).Path
$startup = New-CimInstance -ClassName Win32_ProcessStartup -ClientOnly -Property @{ ShowWindow = [uint16]0 }
$line = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File `"$full`""
$result = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{
  CommandLine = $line; CurrentDirectory = $WorkDir; ProcessStartupInformation = $startup
}
if ($result.ReturnValue -ne 0) { Write-Output 0; exit 1 }
Write-Output $result.ProcessId
