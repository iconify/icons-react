import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/q/qkxs1_a-v.css';
import '../../css/j/jw-r1x4yk.css';
import '../../css/o/o12-1imzx.css';
import '../../css/g/g8wkq_xkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="qkxs1_a-v wm-k"/><path class="jw-r1x4yk wm-shadow"/><path class="o12-1imzx wm-k"/><path class="g8wkq_xkw wm-a"/></g>`,
		"fallback": "withicons:sim-card-engrave",
	});
}

export default Component;
