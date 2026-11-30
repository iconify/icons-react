import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/ce_9gdb_y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ce_9gdb_y"/>`,
		"fallback": "kineticons:strapi-logo-filled",
	});
}

export default Component;
