import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/may0skhur.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="may0skhur"/>`,
		"fallback": "kineticons:dash0-logo-filled",
	});
}

export default Component;
