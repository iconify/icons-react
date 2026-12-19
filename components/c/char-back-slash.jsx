import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zj71c3bbr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="zj71c3bbr"/>`,
		"fallback": "qingicon:char-back-slash",
	});
}

export default Component;
