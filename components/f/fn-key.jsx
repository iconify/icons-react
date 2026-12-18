import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jgjjp7t-j.css';
import '../../css/f/fnu2wgb2z.css';
import '../../css/u/uy-05gbmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jgjjp7t-j"/><line x1="3" x2="21" y1="17.5" y2="17.5"/><path class="fnu2wgb2z"/><line x1="7.25" x2="10" y1="10" y2="10"/><path class="uy-05gbmi"/></g>`,
		"fallback": "nodo:fn-key",
	});
}

export default Component;
