import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7fq3z3sj.css';
import '../../css/j/jrxwwdrxe.css';
import '../../css/p/po7410n6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h7fq3z3sj"/><path class="jrxwwdrxe"/><path class="po7410n6h"/></g>`,
		"fallback": "fmicon:shield-security-broken",
	});
}

export default Component;
