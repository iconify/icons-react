import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y_0803bnr.css';
import '../../css/n/n_sq8uh7x.css';
import '../../css/t/twav53byr.css';
import '../../css/y/ymqlmabed.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y_0803bnr"/><path class="y_0803bnr"/><path class="n_sq8uh7x"/><path class="twav53byr"/><path class="ymqlmabed"/></g>`,
		"fallback": "kineticons:message-circle-text-duotone",
	});
}

export default Component;
