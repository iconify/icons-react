import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d2qqsnbjy.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/j/jxhgo-syj.css';
import '../../css/j/j81oo0bvs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="d2qqsnbjy"/><g class="q6jngzbaq"><path class="jxhgo-syj"/><path class="j81oo0bvs"/></g></g>`,
		"fallback": "fmicon:call-add-twotone",
	});
}

export default Component;
