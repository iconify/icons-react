import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/th125_48b.css';
import '../../css/t/tb-33syjm.css';
import '../../css/b/b7x_ohb9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="th125_48b"/><path class="tb-33syjm"/><circle class="b7x_ohb9z"/></g>`,
		"fallback": "nodo:sharpener",
	});
}

export default Component;
