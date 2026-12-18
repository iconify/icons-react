import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/oxtfbbc9s.css';
import '../../css/a/ag9f1esvy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="oxtfbbc9s"/><path class="ag9f1esvy"/></g>`,
		"fallback": "nodo:blocks",
	});
}

export default Component;
