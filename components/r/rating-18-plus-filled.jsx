import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nxfqq3ylz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nxfqq3ylz"/>`,
		"fallback": "tabler:rating-18-plus-filled",
	});
}

export default Component;
