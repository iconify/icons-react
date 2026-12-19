import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bgl0h5b4s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bgl0h5b4s"/>`,
		"fallback": "qingicon:message-circle-check",
	});
}

export default Component;
