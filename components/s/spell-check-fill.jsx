import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d1x7h-dtv.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d1x7h-dtv"/>`,
		"fallback": "pullo:spell-check-fill",
	});
}

export default Component;
