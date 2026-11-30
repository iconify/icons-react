import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ftkgx38fe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ftkgx38fe"/>`,
		"fallback": "kineticons:selenium-logo-filled",
	});
}

export default Component;
