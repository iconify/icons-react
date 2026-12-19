import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nw1dyhk8k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nw1dyhk8k"/>`,
		"fallback": "qingicon:mail-close",
	});
}

export default Component;
