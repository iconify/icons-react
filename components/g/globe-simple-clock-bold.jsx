import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqzuk1bqe.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqzuk1bqe"/>`,
		"fallback": "pullo:globe-simple-clock-bold",
	});
}

export default Component;
