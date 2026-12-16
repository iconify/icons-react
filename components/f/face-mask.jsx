import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/h/hn4gqlb0n.css';
import '../../css/i/i1ck1n3-m.css';
import '../../css/w/wdh1pfb6t.css';
import '../../css/k/kaqlo5b0w.css';
import '../../css/l/lxg-ebckb.css';
import '../../css/p/peqybc4hi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGzv9Glbdp" cx="8" cy="8.5" r="15" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGYGmIfdze" x1="2" x2="22" y1="8" y2="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path stroke="url(#SVGYGmIfdze)" class="hn4gqlb0n wm-a"/><path stroke="url(#SVGYGmIfdze)" class="i1ck1n3-m wm-a"/><path class="wdh1pfb6t wm-shadow"/><path fill="url(#SVGzv9Glbdp)" class="kaqlo5b0w wm-k"/><path class="lxg-ebckb wm-k"/><path class="peqybc4hi wm-shine"/></g>`,
		"fallback": "withicons-rangoli:face-mask",
	});
}

export default Component;
