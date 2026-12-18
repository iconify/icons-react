import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/luz0ez9zj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="luz0ez9zj"/>`,
		"fallback": "biskit:loader-240",
	});
}

export default Component;
