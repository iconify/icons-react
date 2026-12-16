import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/knuhg2h6m.css';
import '../../css/p/p6ghkcbht.css';
import '../../css/n/nq-poeikw.css';
import '../../css/p/p1odixbbr.css';
import '../../css/w/wbitahbof.css';
import '../../css/y/y89590byp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="knuhg2h6m wm-shadow"/><path class="p6ghkcbht"/><path class="nq-poeikw"/><path class="p1odixbbr"/><path class="wbitahbof"/><path class="y89590byp"/></g>`,
		"fallback": "withicons-retro:cake-slice",
	});
}

export default Component;
