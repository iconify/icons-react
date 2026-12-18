import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y-4p789tp.css';
import '../../css/m/moahs-mvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y-4p789tp"/><path class="moahs-mvg"/></g>`,
		"fallback": "nodo:bell-snooze",
	});
}

export default Component;
