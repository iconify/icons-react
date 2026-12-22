import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/u/uyyahfbzw.css';
import '../../css/s/s9qoq9b1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="uyyahfbzw"/><path class="s9qoq9b1p"/></g>`,
		"fallback": "matita:square-minus",
	});
}

export default Component;
