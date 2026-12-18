import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/je1egkbet.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="je1egkbet"/>`,
		"fallback": "selfhst:ododash-light",
	});
}

export default Component;
