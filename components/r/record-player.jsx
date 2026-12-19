import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/o/onm6bqb_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="onm6bqb_b"/>`,
		"fallback": "qingicon:record-player",
	});
}

export default Component;
