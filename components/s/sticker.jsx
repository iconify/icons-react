import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwtsxwu5q.css';
import '../../css/p/p0vj2u-ky.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mwtsxwu5q"/><path class="p0vj2u-ky"/></g>`,
		"fallback": "fmicon:sticker",
	});
}

export default Component;
