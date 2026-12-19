import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/s/sh6xgxfwm.css';
import '../../css/t/tm7vzzu-q.css';
import '../../css/v/vxghgqbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uwx98z57t"/><path class="sh6xgxfwm"/><path class="tm7vzzu-q"/><path class="vxghgqbog"/></g>`,
		"fallback": "fmicon:trush-square-broken",
	});
}

export default Component;
