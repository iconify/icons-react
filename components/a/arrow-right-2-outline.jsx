import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/q/qzmw0yvyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="qzmw0yvyu"/>`,
		"fallback": "fmicon:arrow-right-2-outline",
	});
}

export default Component;
