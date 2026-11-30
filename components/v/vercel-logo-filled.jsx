import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k-qy5pb8m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k-qy5pb8m"/>`,
		"fallback": "kineticons:vercel-logo-filled",
	});
}

export default Component;
