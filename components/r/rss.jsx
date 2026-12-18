import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jr3xvwvkn.css';
import '../../css/q/qwx6h4bis.css';
import '../../css/x/xl9ogublu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jr3xvwvkn"/><path class="qwx6h4bis"/><path class="xl9ogublu"/></g>`,
		"fallback": "kubai-line:rss",
	});
}

export default Component;
