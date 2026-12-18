import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y8oaugbma.css';
import '../../css/z/z-49birlz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="y8oaugbma"/><path class="z-49birlz"/><line x1="7.6" x2="11.9" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:text-style",
	});
}

export default Component;
