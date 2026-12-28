import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/wvokx1b-u.css';
import '../../css/i/ift56jbuy.css';
import '../../css/q/qkf5tpi1j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="wvokx1b-u"/><path class="ift56jbuy"/><path class="qkf5tpi1j"/>`,
		"fallback": "flag:cg-1x1",
	});
}

export default Component;
