import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ccwce9aez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ccwce9aez"/>`,
		"fallback": "kineticons:openstack-logo",
	});
}

export default Component;
