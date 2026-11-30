import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uh7ad5vuw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uh7ad5vuw"/>`,
		"fallback": "kineticons:sqlite-logo-filled",
	});
}

export default Component;
