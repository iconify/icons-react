import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i8jlk7boi.css';
import '../../css/r/r4y_9vxip.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i8jlk7boi"/><line x1="17.5" x2="21" y1="8.5" y2="8.5"/><path class="r4y_9vxip"/><line x1="11.5" x2="11.5" y1="11" y2="15.5"/></g>`,
		"fallback": "nodo:caulking-gun",
	});
}

export default Component;
