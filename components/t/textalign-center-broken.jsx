import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kd6fwzeep.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/z/z5r515bkv.css';
import '../../css/c/ccwq2bv8i.css';
import '../../css/p/pu91j7b9t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kd6fwzeep"/><path class="fedpg_vtg"/><path class="z5r515bkv"/><path class="ccwq2bv8i"/><path class="pu91j7b9t"/></g>`,
		"fallback": "fmicon:textalign-center-broken",
	});
}

export default Component;
