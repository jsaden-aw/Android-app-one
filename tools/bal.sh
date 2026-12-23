#!/bin/bash
# short balance table: average and worst class per fight
cd "$(dirname "$0")/.."; node tools/balance.mjs ${1:-300} | awk '{if(/BAD|STUCK/){print;next}k=$2;w[k]+=$5;r[k]+=$7;h[k]+=$10;if(!(k in m)||$5+0<m[k])m[k]=$5+0;if(!(k in o))o[k]=++n;} END{for(k in o)printf "%d %-10s avg win %d%% worst %d%% rounds %.1f hp %d%%\n",o[k],k,w[k]/4,m[k],r[k]/4,h[k]/4}' | sort -n
