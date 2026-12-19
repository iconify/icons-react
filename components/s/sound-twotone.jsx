import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/te_0gvbfk.css';
import '../../css/y/y89fi9btc.css';
import '../../css/j/j36pyxb_s.css';
import '../../css/u/uygcmhbmp.css';
import '../../css/m/mj3m84pye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="te_0gvbfk"/><path class="y89fi9btc"/><path class="j36pyxb_s"/><path class="uygcmhbmp"/><path class="mj3m84pye"/></g>`,
		"fallback": "fmicon:sound-twotone",
	});
}

export default Component;
