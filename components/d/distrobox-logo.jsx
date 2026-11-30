import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dhf9c6bvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="dhf9c6bvh"/>`,
		"fallback": "kineticons:distrobox-logo",
	});
}

export default Component;
