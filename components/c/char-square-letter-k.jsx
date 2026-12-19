import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hxv3cabjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hxv3cabjh"/>`,
		"fallback": "qingicon:char-square-letter-k",
	});
}

export default Component;
