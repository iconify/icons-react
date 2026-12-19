import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1trvukqi.css';
import '../../css/g/g33704bvg.css';
import '../../css/s/smcyxbd0b.css';
import '../../css/w/wfdgkd47c.css';
import '../../css/n/n8jtimoub.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f1trvukqi"/><path class="g33704bvg"/><path class="smcyxbd0b"/><path class="wfdgkd47c"/><path class="n8jtimoub"/></g>`,
		"fallback": "fmicon:milk-twotone",
	});
}

export default Component;
