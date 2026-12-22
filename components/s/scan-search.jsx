import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/p/pmbw8gbbj.css';
import '../../css/o/obos4gm_k.css';
import '../../css/k/k8s-o0b9y.css';
import '../../css/k/kr1e_q99v.css';
import '../../css/b/bjvr3rbip.css';
import '../../css/v/v-z3hrb6t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="pmbw8gbbj"/><path class="obos4gm_k"/><path class="k8s-o0b9y"/><path class="kr1e_q99v"/><path class="bjvr3rbip"/><path class="v-z3hrb6t"/></g>`,
		"fallback": "matita:scan-search",
	});
}

export default Component;
