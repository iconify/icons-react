import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fqk8mibcy.css';
import '../../css/y/yfymn2bvd.css';
import '../../css/b/b3wu_jb4j.css';
import '../../css/h/h2vztqb-k.css';
import '../../css/p/pq3iob5hr.css';
import '../../css/m/m6kbp9biu.css';
import '../../css/e/e1ujo_-nc.css';
import '../../css/m/mgxvan4no.css';
import '../../css/b/bgohz9bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG8lPWnc6X" x1="9" x2="13" y1="9" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="fqk8mibcy"/><stop offset="1" class="yfymn2bvd"/></linearGradient></defs><path fill="url(#SVG8lPWnc6X)" class="b3wu_jb4j wm-k"/><path class="h2vztqb-k wm-shine"/><path class="pq3iob5hr wm-k"/><path class="m6kbp9biu wm-k"/><circle class="e1ujo_-nc wm-k"/><circle class="mgxvan4no wm-k"/><path class="bgohz9bjn wm-k"/></g>`,
		"fallback": "withicons-utsav:worm",
	});
}

export default Component;
