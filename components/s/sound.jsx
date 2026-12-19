import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/te_0gvbfk.css';
import '../../css/l/lioeq18ni.css';
import '../../css/j/j36pyxb_s.css';
import '../../css/e/e0kt2yv0a.css';
import '../../css/m/mj3m84pye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="te_0gvbfk"/><path class="lioeq18ni"/><path class="j36pyxb_s"/><path class="e0kt2yv0a"/><path class="mj3m84pye"/></g>`,
		"fallback": "fmicon:sound",
	});
}

export default Component;
