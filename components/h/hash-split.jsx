import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yftl1rbwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yftl1rbwn"/>`,
		"fallback": "qingicon:hash-split",
	});
}

export default Component;
