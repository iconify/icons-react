import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gigpn5c7v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gigpn5c7v"/>`,
		"fallback": "kineticons:codacy-logo",
	});
}

export default Component;
