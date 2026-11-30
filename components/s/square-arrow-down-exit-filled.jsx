import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/o_kbe618y.css';
import '../../css/w/w8_mg-bgh.css';
import '../../css/s/s55olbcqz.css';
import '../../css/o/o8uz3xbqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGlHvfyc6d" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="o_kbe618y"/><path class="w8_mg-bgh"/></mask><g mask="url(#SVGlHvfyc6d)"><path class="s55olbcqz"/></g><path class="o8uz3xbqw"/></g>`,
		"fallback": "kineticons:square-arrow-down-exit-filled",
	});
}

export default Component;
