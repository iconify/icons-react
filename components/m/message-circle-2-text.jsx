import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/uqaulybup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="uqaulybup"/>`,
		"fallback": "qingicon:message-circle-2-text",
	});
}

export default Component;
