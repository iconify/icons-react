import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r509n3b5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r509n3b5m"/>`,
		"fallback": "iconaut:voice-isolation-solid",
	});
}

export default Component;
