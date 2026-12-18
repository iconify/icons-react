import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f2pqn5bcc.css';
import '../../css/b/bxz0n-bjj.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/v/vge05lbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f2pqn5bcc"/><path class="bxz0n-bjj"/><path class="s7ohnhblw"/><path class="vge05lbog"/></g>`,
		"fallback": "biskit:credit-card",
	});
}

export default Component;
