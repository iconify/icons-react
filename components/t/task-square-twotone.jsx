import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/icgysdb8y.css';
import '../../css/r/rm5durvbt.css';
import '../../css/p/pn0z7bhgp.css';
import '../../css/z/z8_8k6bcb.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="icgysdb8y"/><path class="rm5durvbt"/><path class="pn0z7bhgp"/><path class="z8_8k6bcb"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:task-square-twotone",
	});
}

export default Component;
