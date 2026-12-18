import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/q/q7-objb1b.css';
import '../../css/j/j3ics0bvk.css';
import '../../css/d/d51buq3ti.css';
import '../../css/y/yl6o83_mn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="q7-objb1b"/><path class="j3ics0bvk"/><path class="d51buq3ti"/><path class="yl6o83_mn"/></g>`,
		"fallback": "biskit:emoji-neutral-square",
	});
}

export default Component;
