import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rp9ctjb9r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rp9ctjb9r"/>`,
		"fallback": "kineticons:platformio-logo",
	});
}

export default Component;
