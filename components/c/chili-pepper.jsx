import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqf_z6bzw.css';
import '../../css/z/z-djcfivm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gqf_z6bzw"/><path class="z-djcfivm"/></g>`,
		"fallback": "nodo:chili-pepper",
	});
}

export default Component;
