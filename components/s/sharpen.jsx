import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/ftxjvmvuf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ftxjvmvuf"/><line x1="12" x2="12" y1="7" y2="19.5"/></g>`,
		"fallback": "nodo:sharpen",
	});
}

export default Component;
