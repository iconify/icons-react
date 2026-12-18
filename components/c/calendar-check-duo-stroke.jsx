import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/o72yvpbke.css';
import '../../css/m/m5pz3y6hx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="o72yvpbke"/><path class="m5pz3y6hx"/>`,
		"fallback": "pikaicons:calendar-check-duo-stroke",
	});
}

export default Component;
