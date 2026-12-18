import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycx59achs.css';
import '../../css/c/c7a463b4h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ycx59achs"/><path class="c7a463b4h"/></g>`,
		"fallback": "nodo:inspect-element",
	});
}

export default Component;
