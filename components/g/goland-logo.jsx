import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/og_t21b4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="og_t21b4q"/>`,
		"fallback": "kineticons:goland-logo",
	});
}

export default Component;
