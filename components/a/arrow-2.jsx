import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ycos_vjzj.css';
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
		"content": `<g class="hntgybcog"><path class="ycos_vjzj"/><path class="n-kd9nbyq"/><path class="vrnlm_zal"/><path class="ct885_sei"/></g>`,
		"fallback": "fmicon:arrow-2",
	});
}

export default Component;
