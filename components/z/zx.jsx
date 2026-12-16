import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j1ir2qciw.css';
import '../../css/o/onp-96maj.css';
import '../../css/w/wq64epbqo.css';

const viewBox = {"width":256,"height":256};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<defs><linearGradient id="SVGVhMmGdOk" x1="-45.695%" x2="100%" y1="50%" y2="50%"><stop offset="0%" class="j1ir2qciw"/><stop offset="100%" class="onp-96maj"/></linearGradient></defs><path fill="url(#SVGVhMmGdOk)" class="wq64epbqo"/>`,
		"fallback": "thesvg-color:zx",
	});
}

export default Component;
