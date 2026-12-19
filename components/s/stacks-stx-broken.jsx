import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hq4q5qrib.css';
import '../../css/p/pkmr4vbqb.css';
import '../../css/a/a1u30ac1u.css';
import '../../css/w/wjd-nlbel.css';
import '../../css/z/zpl_h9hzo.css';
import '../../css/z/zr-f3s48y.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hq4q5qrib"/><path class="pkmr4vbqb"/><path class="a1u30ac1u"/><path class="wjd-nlbel"/><path class="zpl_h9hzo"/><path class="zr-f3s48y"/><path class="uhylgybmb"/></g>`,
		"fallback": "fmicon:stacks-stx-broken",
	});
}

export default Component;
