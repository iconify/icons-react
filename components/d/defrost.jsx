import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tp-1n2e4f.css';
import '../../css/m/m8h-tbywy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tp-1n2e4f"/><path class="m8h-tbywy"/></g>`,
		"fallback": "nodo:defrost",
	});
}

export default Component;
