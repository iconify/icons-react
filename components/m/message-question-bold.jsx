import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i77wbbtln.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i77wbbtln"/>`,
		"fallback": "fmicon:message-question-bold",
	});
}

export default Component;
