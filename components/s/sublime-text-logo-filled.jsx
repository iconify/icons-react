import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/ndi3subhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ndi3subhr"/>`,
		"fallback": "kineticons:sublime-text-logo-filled",
	});
}

export default Component;
