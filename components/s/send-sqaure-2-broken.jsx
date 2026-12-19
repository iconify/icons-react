import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/d/dfsu0pbpk.css';
import '../../css/z/zlbyasbbf.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="dfsu0pbpk"/><path class="zlbyasbbf"/><path class="pjw5klbkg"/></g>`,
		"fallback": "fmicon:send-sqaure-2-broken",
	});
}

export default Component;
