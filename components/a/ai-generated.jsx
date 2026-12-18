import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jsrfp98ey.css';
import '../../css/y/y0v1hubjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="jsrfp98ey"/><path class="y0v1hubjv"/><line x1="7.55" x2="12.45" y1="14" y2="14"/><line x1="17" x2="17" y1="7" y2="17"/></g>`,
		"fallback": "nodo:ai-generated",
	});
}

export default Component;
