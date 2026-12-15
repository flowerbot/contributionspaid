# DORAS local development server
# run this in powershell to start the local server for DORAS development:
$env:HOST = "127.0.0.1"
$env:PORT = "3002"

Set-Location $PSScriptRoot
# place the feedback file outside of the repo so it is not checked in to git or accessible by others
$env:FEEDBACK_FILE = "path_to_feedback_file.csv"

node server.js