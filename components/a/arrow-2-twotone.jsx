import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/i/ir8gwjb4s.css';
import '../../css/n/n-kd9nbyq.css';
import '../../css/v/vrnlm_zal.css';
import '../../css/c/ct885_sei.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><g class="n52mgrb1s"><path class="ir8gwjb4s"/><path class="n-kd9nbyq"/></g><path class="vrnlm_zal"/><path class="ct885_sei"/></g>`,
		"fallback": "fmicon:arrow-2-twotone",
	});
}

export default Component;
