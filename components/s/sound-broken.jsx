import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/te_0gvbfk.css';
import '../../css/l/lioeq18ni.css';
import '../../css/o/op_atcq3h.css';
import '../../css/m/m-avqy_ou.css';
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
		"content": `<g class="hntgybcog"><path class="te_0gvbfk"/><path class="lioeq18ni"/><path class="op_atcq3h"/><path class="m-avqy_ou"/><path class="e0kt2yv0a"/><path class="mj3m84pye"/></g>`,
		"fallback": "fmicon:sound-broken",
	});
}

export default Component;
