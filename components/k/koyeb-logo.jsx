import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e8g1rbz8s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e8g1rbz8s"/>`,
		"fallback": "kineticons:koyeb-logo",
	});
}

export default Component;
