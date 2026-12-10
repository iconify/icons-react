import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yadd2cbnw.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yadd2cbnw"/>`,
		"fallback": "pullo:gift-card-fill",
	});
}

export default Component;
