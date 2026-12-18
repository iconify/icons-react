import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/incicvb6s.css';
import '../../css/k/k2ukzqbwu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="incicvb6s"/><path class="k2ukzqbwu"/></g>`,
		"fallback": "nodo:welding-mask",
	});
}

export default Component;
