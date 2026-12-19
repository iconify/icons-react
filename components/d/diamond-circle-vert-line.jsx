import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ij0_bqx7n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ij0_bqx7n"/>`,
		"fallback": "qingicon:diamond-circle-vert-line",
	});
}

export default Component;
