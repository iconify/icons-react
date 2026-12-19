import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dpgj43pgm.css';
import '../../css/b/bv0a3_a2t.css';
import '../../css/x/xltv5l6oc.css';
import '../../css/a/arfq5cg_l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dpgj43pgm"/><path class="bv0a3_a2t"/><path class="xltv5l6oc"/><path class="arfq5cg_l"/></g>`,
		"fallback": "fmicon:profile-2user-twotone",
	});
}

export default Component;
