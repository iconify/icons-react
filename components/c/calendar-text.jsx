import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gakpt7l2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gakpt7l2b"/>`,
		"fallback": "qingicon:calendar-text",
	});
}

export default Component;
