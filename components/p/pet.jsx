import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrn231b_g.css';
import '../../css/b/bemx98bbk.css';
import '../../css/r/r02rsmrgl.css';
import '../../css/a/aalg0cg-v.css';
import '../../css/x/xiraujgmm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrn231b_g"/><path class="bemx98bbk"/><path class="r02rsmrgl"/><path class="aalg0cg-v"/><path class="xiraujgmm"/></g>`,
		"fallback": "fmicon:pet",
	});
}

export default Component;
