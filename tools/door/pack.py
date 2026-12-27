#!/usr/bin/env python3
"""Turns gym.src.ps1 into gym.txt, one line to paste into Windows PowerShell."""
import os, re
D = os.path.dirname(os.path.abspath(__file__))
s = re.sub(r'<#.*?#>', '', open(os.path.join(D, 'gym.src.ps1'), encoding='ascii').read(), flags=re.S)
open(os.path.join(D, 'gym.txt'), 'w').write(''.join(l.strip() for l in s.splitlines()) + '\n')
