import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/ubpz20bhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ubpz20bhd"/>`,
		"fallback": "kineticons:sublime-text-logo",
	});
}

export default Component;
