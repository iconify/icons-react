import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/a/ajux9gg7s.css';
import '../../css/m/mz0a74bxr.css';
import '../../css/x/x54f_np1o.css';
import '../../css/j/jld8tsabx.css';
import '../../css/o/o357psb_k.css';
import '../../css/u/uk10o5rkb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="ajux9gg7s"/><path class="mz0a74bxr"/><path class="x54f_np1o"/><path class="jld8tsabx"/><path class="o357psb_k"/><path class="uk10o5rkb"/></g>`,
		"fallback": "fmicon:figma-2-broken",
	});
}

export default Component;
