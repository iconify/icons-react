import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/unyrm2bev.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="unyrm2bev"/>`,
		"fallback": "withicons:scan-line-solid",
	});
}

export default Component;
