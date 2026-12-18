import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m26jjjafv.css';
import '../../css/v/v05g4miut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="m26jjjafv"/><path class="v05g4miut"/></g>`,
		"fallback": "nodo:ultra-wideband",
	});
}

export default Component;
