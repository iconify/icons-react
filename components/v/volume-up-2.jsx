import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nlw1a86ru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nlw1a86ru"/>`,
		"fallback": "qingicon:volume-up-2",
	});
}

export default Component;
