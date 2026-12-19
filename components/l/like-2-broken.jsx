import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/p-wuf8bic.css';
import '../../css/q/qoqin4bkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="p-wuf8bic"/><path class="qoqin4bkb"/></g>`,
		"fallback": "fmicon:like-2-broken",
	});
}

export default Component;
