import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qpd8zabod.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qpd8zabod"/>`,
		"fallback": "qingicon:bug-detection",
	});
}

export default Component;
