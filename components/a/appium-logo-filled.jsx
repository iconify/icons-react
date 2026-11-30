import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/ln6nu2bjd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ln6nu2bjd"/>`,
		"fallback": "kineticons:appium-logo-filled",
	});
}

export default Component;
