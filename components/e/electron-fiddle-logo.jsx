import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z5dzw5cvz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z5dzw5cvz"/>`,
		"fallback": "kineticons:electron-fiddle-logo",
	});
}

export default Component;
