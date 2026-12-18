import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b3ig6l91o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b3ig6l91o"/><line x1="13.85" x2="20.25" y1="13.85" y2="20.25"/></g>`,
		"fallback": "nodo:tennis-racket",
	});
}

export default Component;
