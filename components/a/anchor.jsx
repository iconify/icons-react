import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye8ey5bsx.css';
import '../../css/f/fms32vbxy.css';
import '../../css/f/f6a82rrqn.css';
import '../../css/o/o7uo-pqbl.css';
import '../../css/i/ikm7m2blv.css';
import '../../css/p/pd01kgbhd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ye8ey5bsx"/><path class="fms32vbxy"/><path class="f6a82rrqn"/><path class="o7uo-pqbl"/><path class="ikm7m2blv"/><path class="pd01kgbhd"/></g>`,
		"fallback": "biskit:anchor",
	});
}

export default Component;
