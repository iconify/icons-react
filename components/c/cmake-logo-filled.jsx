import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nucjw908r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nucjw908r"/>`,
		"fallback": "kineticons:cmake-logo-filled",
	});
}

export default Component;
