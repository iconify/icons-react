import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uucazzbtt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uucazzbtt"/>`,
		"fallback": "kineticons:stack-exchange-logo-filled",
	});
}

export default Component;
