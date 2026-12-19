import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n7kw2c-si.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n7kw2c-si"/>`,
		"fallback": "qingicon:message-circle-dots",
	});
}

export default Component;
