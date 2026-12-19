import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uux50rbqe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uux50rbqe"/>`,
		"fallback": "fmicon:arrow-circle-left-bold",
	});
}

export default Component;
