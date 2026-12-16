import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yj0p8yb3c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yj0p8yb3c"/>`,
		"fallback": "withicons:folder-heart-solid",
	});
}

export default Component;
