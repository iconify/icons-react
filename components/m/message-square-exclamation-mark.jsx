import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/r/rdz-yh62o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="rdz-yh62o"/>`,
		"fallback": "qingicon:message-square-exclamation-mark",
	});
}

export default Component;
