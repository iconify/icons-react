import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/z5hej4bfb.css';
import '../../css/c/c0ep9bc6s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="z5hej4bfb"/><rect class="c0ep9bc6s"/><line x1="9.5" x2="14.5" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:printer",
	});
}

export default Component;
