import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bryfmg42z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bryfmg42z"/>`,
		"fallback": "kineticons:alpine-linux-logo",
	});
}

export default Component;
