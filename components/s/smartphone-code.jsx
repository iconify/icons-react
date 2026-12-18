import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tx62z9bis.css';
import '../../css/h/hiwphggrh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tx62z9bis"/><path class="hiwphggrh"/></g>`,
		"fallback": "nodo:smartphone-code",
	});
}

export default Component;
