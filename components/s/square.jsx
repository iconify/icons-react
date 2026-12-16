import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t5mrk6mkb.css';
import '../../css/b/bmvlsf21d.css';
import '../../css/p/pnjr8_b7e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vkghwac4g.css';
import '../../css/a/a937s988w.css';
import '../../css/x/x6i16wbsv.css';
import '../../css/q/qsuoptbpn.css';
import '../../css/y/yqwllmqht.css';
import '../../css/h/hidq1dbbi.css';
import '../../css/o/ocpowpxbw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGHDmqXcrS" x1="0" x2="0" y1="-40" y2="80" gradientUnits="userSpaceOnUse"><stop offset="0" class="t5mrk6mkb"/><stop offset="1" class="bmvlsf21d"/></linearGradient><linearGradient id="SVGhQkBrcDs" x1="2.5" x2="21.5" y1="2.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="pnjr8_b7e"/><stop offset=".5" class="stui2mbih"/><stop offset=".5" class="vkghwac4g"/><stop offset="1" class="a937s988w"/></linearGradient></defs><path fill="url(#SVGHDmqXcrS)" class="wm-shadow x6i16wbsv"/><path class="qsuoptbpn wm-k"/><path fill="url(#SVGhQkBrcDs)" class="wm-k yqwllmqht"/><path class="hidq1dbbi wm-k"/><path class="ocpowpxbw wm-shine"/></g>`,
		"fallback": "withicons-suite:square",
	});
}

export default Component;
