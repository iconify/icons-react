import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/r9ef2ac5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="r9ef2ac5z"/>`,
		"fallback": "kineticons:drone-logo",
	});
}

export default Component;
