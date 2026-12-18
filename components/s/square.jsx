import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wbr7r0bpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wbr7r0bpz"/>`,
		"fallback": "kubai-line:square",
	});
}

export default Component;
