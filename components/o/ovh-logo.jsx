import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nk1w5cb8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nk1w5cb8k"/>`,
		"fallback": "kineticons:ovh-logo",
	});
}

export default Component;
