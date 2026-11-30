import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yihqy5nep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yihqy5nep"/>`,
		"fallback": "kineticons:google-cloud-logo-filled",
	});
}

export default Component;
