import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/f/f_clk_but.css';
import '../../css/y/y5c60db7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="f_clk_but wm-k"/><path class="wm-s y5c60db7a"/></g>`,
		"fallback": "withicons:cloud-moon-rain-gloss",
	});
}

export default Component;
