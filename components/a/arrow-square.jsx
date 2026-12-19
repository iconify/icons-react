import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/c1xb1l3-s.css';
import '../../css/o/oe22dlboy.css';
import '../../css/e/evvnd9bxw.css';
import '../../css/o/o_5_63b6a.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="c1xb1l3-s"/><path class="oe22dlboy"/><path class="evvnd9bxw"/><path class="o_5_63b6a"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:arrow-square",
	});
}

export default Component;
