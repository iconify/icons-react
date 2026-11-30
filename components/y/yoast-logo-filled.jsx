import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nh0zw-btf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nh0zw-btf"/>`,
		"fallback": "kineticons:yoast-logo-filled",
	});
}

export default Component;
