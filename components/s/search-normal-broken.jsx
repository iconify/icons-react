import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xnripfbvz.css';
import '../../css/w/w9kh1ac4n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xnripfbvz"/><path class="w9kh1ac4n"/></g>`,
		"fallback": "fmicon:search-normal-broken",
	});
}

export default Component;
