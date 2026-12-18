import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nyo7zp0ga.css';
import '../../css/v/v50bmacje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nyo7zp0ga"/><path class="v50bmacje"/>`,
		"fallback": "pikaicons:package-01-contrast",
	});
}

export default Component;
