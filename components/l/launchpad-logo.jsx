import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bjd0fubev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bjd0fubev"/>`,
		"fallback": "kineticons:launchpad-logo",
	});
}

export default Component;
