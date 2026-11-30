import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qd9n8da7z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qd9n8da7z"/>`,
		"fallback": "kineticons:macports-logo",
	});
}

export default Component;
