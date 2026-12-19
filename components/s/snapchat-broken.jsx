import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/ddvgu8bvv.css';
import '../../css/b/bxgzspbrn.css';
import '../../css/g/g82mwlq4u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ddvgu8bvv"><path class="bxgzspbrn"/><path class="g82mwlq4u"/></g>`,
		"fallback": "fmicon:snapchat-broken",
	});
}

export default Component;
