import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tpjm9acot.css';
import '../../css/u/usizjzl4d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tpjm9acot"/><path class="usizjzl4d"/>`,
		"fallback": "pikaicons:calendar-check-contrast",
	});
}

export default Component;
