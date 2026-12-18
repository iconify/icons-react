import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/y/y6x57nb8d.css';
import '../../css/p/pk78utnux.css';
import '../../css/m/mumawidxh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="y6x57nb8d"/><path class="pk78utnux"/><path class="mumawidxh"/></g>`,
		"fallback": "biskit:pound-square",
	});
}

export default Component;
