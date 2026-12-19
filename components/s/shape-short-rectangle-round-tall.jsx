import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zqkhjkl7l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zqkhjkl7l"/>`,
		"fallback": "qingicon:shape-short-rectangle-round-tall",
	});
}

export default Component;
