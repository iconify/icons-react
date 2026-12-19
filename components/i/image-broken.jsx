import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgwzqhbmz.css';
import '../../css/u/u6b7jfb6w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zgwzqhbmz"/><path class="u6b7jfb6w"/></g>`,
		"fallback": "fmicon:image-broken",
	});
}

export default Component;
