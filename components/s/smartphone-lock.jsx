import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t_2lkqbxb.css';
import '../../css/x/x786vtbir.css';
import '../../css/n/n-rpymbvs.css';
import '../../css/z/zc3xjms2b.css';
import '../../css/r/rk30f3brf.css';
import '../../css/k/kr77gb0uy.css';
import '../../css/r/rjas32bmi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="t_2lkqbxb"><path class="wm-shadow x786vtbir"/><path class="n-rpymbvs"/><path class="zc3xjms2b"/><path class="rk30f3brf"/><path class="kr77gb0uy wm-shine"/><path class="rjas32bmi wm-deco"/></g>`,
		"fallback": "withicons-sticker:smartphone-lock",
	});
}

export default Component;
