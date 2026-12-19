import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/saqedjbve.css';
import '../../css/t/t749y29di.css';
import '../../css/m/mb7b9ublb.css';
import '../../css/u/u7w4hybiw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="saqedjbve"/><path class="t749y29di"/><path class="mb7b9ublb"/><path class="u7w4hybiw"/></g>`,
		"fallback": "fmicon:location-slash-outline",
	});
}

export default Component;
