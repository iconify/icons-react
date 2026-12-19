import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv0tf0xoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nv0tf0xoq"/>`,
		"fallback": "qingicon:privacy",
	});
}

export default Component;
