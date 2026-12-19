import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jqvn0qugi.css';
import '../../css/g/g1mw3gnny.css';
import '../../css/h/hjoo1ec2y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="jqvn0qugi"/><path class="g1mw3gnny"/><path class="hjoo1ec2y"/></g>`,
		"fallback": "fmicon:profile-circle-bulk",
	});
}

export default Component;
