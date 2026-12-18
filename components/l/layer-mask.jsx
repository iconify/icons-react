import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t70helzpb.css';
import '../../css/c/c-0lzgb4j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t70helzpb"/><path class="c-0lzgb4j"/></g>`,
		"fallback": "nodo:layer-mask",
	});
}

export default Component;
