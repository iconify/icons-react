import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/b/bpmchurrp.css';
import '../../css/b/bllz86bue.css';
import '../../css/j/ji_ge-72d.css';
import '../../css/x/xauwe9beb.css';
import '../../css/m/mocrx030e.css';
import '../../css/x/xp6le-bhl.css';
import '../../css/f/fmot8-bqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="bpmchurrp"/><path class="bllz86bue"/><path class="ji_ge-72d"/><path class="xauwe9beb"/><path class="mocrx030e"/><path class="xp6le-bhl"/><path class="fmot8-bqx"/></g>`,
		"fallback": "matita:text-select",
	});
}

export default Component;
