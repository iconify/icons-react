import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/spl6a1bng.css';
import '../../css/s/sh0gqhbek.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="spl6a1bng"/><path class="sh0gqhbek"/></g>`,
		"fallback": "nodo:heart-pulse-alert",
	});
}

export default Component;
