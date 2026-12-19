import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yyxuqpbof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yyxuqpbof"/>`,
		"fallback": "fmicon:play-outline",
	});
}

export default Component;
