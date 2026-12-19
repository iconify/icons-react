import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sqcqk5b7i.css';
import '../../css/k/k2hw1sbrc.css';
import '../../css/y/yel_1tu3x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sqcqk5b7i"/><path class="k2hw1sbrc"/><path class="yel_1tu3x"/></g>`,
		"fallback": "fmicon:undo-broken",
	});
}

export default Component;
