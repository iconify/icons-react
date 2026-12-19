import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/ipzejuxrp.css';
import '../../css/k/k7zt25_qs.css';
import '../../css/m/mwnrlubap.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/q/qd5uemblr.css';
import '../../css/o/oj8s7ubgh.css';
import '../../css/l/l56gjzbzm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ipzejuxrp"/><path class="k7zt25_qs"/><path class="mwnrlubap"/><g class="n52mgrb1s"><path class="qd5uemblr"/><path class="oj8s7ubgh"/><path class="l56gjzbzm"/></g></g>`,
		"fallback": "fmicon:git-pull-request-twotone",
	});
}

export default Component;
