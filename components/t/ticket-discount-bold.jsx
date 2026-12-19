import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zc14tq5yx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zc14tq5yx"/>`,
		"fallback": "fmicon:ticket-discount-bold",
	});
}

export default Component;
