#!/usr/bin/env bash
k="kubectl"
$k -n gitea port-forward svc/gitea-http 8082:3000 &
$k -n harbor port-forward svc/harbor-core 8083:80 &
