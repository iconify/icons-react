import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wc7xyqbxd.css';
import '../../css/h/hh5zv9bsp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wc7xyqbxd"/><line x1="13.5" x2="4" y1="13.5" y2="4"/><path class="hh5zv9bsp"/></g>`,
		"fallback": "nodo:arrow-circle-out-up-left",
	});
}

export default Component;
