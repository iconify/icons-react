import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/evm3l0m1u.css';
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
		"content": `<g class="hntgybcog"><path class="evm3l0m1u"/><path class="bemx98bbk"/><path class="r02rsmrgl"/><path class="aalg0cg-v"/><path class="xiraujgmm"/></g>`,
		"fallback": "fmicon:pet-broken",
	});
}

export default Component;
