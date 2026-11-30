import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f0u4pt31w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f0u4pt31w"/>`,
		"fallback": "kineticons:reason-logo-filled",
	});
}

export default Component;
