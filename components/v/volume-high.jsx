import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/j/j6t2hobtv.css';
import '../../css/g/g09g8ibrd.css';
import '../../css/v/vf29wgbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="j6t2hobtv"/><path class="g09g8ibrd"/><path class="vf29wgbwm"/></g>`,
		"fallback": "fmicon:volume-high",
	});
}

export default Component;
