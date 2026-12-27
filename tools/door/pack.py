#!/usr/bin/env python3
"""Makes the one-line versions to paste into Windows PowerShell.
gym.txt runs the gym program in a window. auto.txt (administrator window) sets it up to start with Windows."""
import os, re
D = os.path.dirname(os.path.abspath(__file__))
def flat(n): return ''.join(l.strip() for l in re.sub(r'<#.*?#>', '', open(os.path.join(D, n), encoding='ascii').read(), flags=re.S).splitlines())
gym = flat('gym.src.ps1')
open(os.path.join(D, 'gym.txt'), 'w').write(gym + '\n')
prog = flat('auto.head.ps1') + 'while($true){&{' + gym + '};Start-Sleep 15}'
open(os.path.join(D, 'auto.txt'), 'w').write(flat('auto.src.ps1').replace('@@PROGRAM@@', prog.replace("'", "''")) + '\n')
