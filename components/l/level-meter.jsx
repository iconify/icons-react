import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rtum2dbvw.css';
import '../../css/j/jazmp0b4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rtum2dbvw"/><path class="jazmp0b4z"/></g>`,
		"fallback": "nodo:level-meter",
	});
}

export default Component;
