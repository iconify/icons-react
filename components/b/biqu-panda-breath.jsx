import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kr4zqkbse.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="kr4zqkbse"/>`,
		"fallback": "cbi:biqu-panda-breath",
	});
}

export default Component;
