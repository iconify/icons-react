import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/ewulbjb1d.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ewulbjb1d"/>`,
		"fallback": "pullo:alarm-snooze",
	});
}

export default Component;
