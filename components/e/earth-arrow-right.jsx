import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pku8rzbun.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="pku8rzbun"/>`,
		"fallback": "qingicon:earth-arrow-right",
	});
}

export default Component;
