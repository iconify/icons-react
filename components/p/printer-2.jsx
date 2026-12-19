import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d91zj3mvb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="d91zj3mvb"/>`,
		"fallback": "qingicon:printer-2",
	});
}

export default Component;
