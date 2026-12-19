import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/k_j2wovxn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="k_j2wovxn"/>`,
		"fallback": "qingicon:chart-proportion",
	});
}

export default Component;
