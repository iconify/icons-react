import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uzol0khdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uzol0khdp"/>`,
		"fallback": "qingicon:message-circle-3",
	});
}

export default Component;
