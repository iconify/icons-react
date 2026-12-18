import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tpjm9acot.css';
import '../../css/m/mjfj2z-lt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tpjm9acot"/><path class="mjfj2z-lt"/>`,
		"fallback": "pikaicons:calendar-contrast",
	});
}

export default Component;
