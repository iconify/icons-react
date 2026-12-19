import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zel-v1vxz.css';
import '../../css/u/ukjc8obaf.css';
import '../../css/c/cp-frklkg.css';
import '../../css/b/bhlp6nbno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zel-v1vxz"/><path class="ukjc8obaf"/><path class="cp-frklkg"/><path class="bhlp6nbno"/></g>`,
		"fallback": "fmicon:call-calling-broken",
	});
}

export default Component;
