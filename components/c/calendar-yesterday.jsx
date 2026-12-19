import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/inxg9z1if.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="inxg9z1if"/>`,
		"fallback": "qingicon:calendar-yesterday",
	});
}

export default Component;
