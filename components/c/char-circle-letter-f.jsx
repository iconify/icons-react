import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wjy_5i1lx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wjy_5i1lx"/>`,
		"fallback": "qingicon:char-circle-letter-f",
	});
}

export default Component;
