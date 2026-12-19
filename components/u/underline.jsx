import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ihvcwj-3t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ihvcwj-3t"/>`,
		"fallback": "qingicon:underline",
	});
}

export default Component;
