import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kvj9ics9c.css';
import '../../css/w/wv6syfbxz.css';
import '../../css/m/mpnb1lbmh.css';

const viewBox = {"width":165,"height":40};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kvj9ics9c"/><path class="wv6syfbxz"/><path class="mpnb1lbmh"/></g>`,
		"fallback": "thesvg-color:togg",
	});
}

export default Component;
