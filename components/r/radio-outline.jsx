import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/adxwjabga.css';
import '../../css/u/u25aopbzy.css';
import '../../css/i/iw--_ftcj.css';
import '../../css/s/swg_6-5cu.css';
import '../../css/s/s9z4lgbvg.css';
import '../../css/o/o_ylonbxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="adxwjabga"/><path class="u25aopbzy"/><path class="iw--_ftcj"/><path class="swg_6-5cu"/><path class="s9z4lgbvg"/><path class="o_ylonbxi"/></g>`,
		"fallback": "fmicon:radio-outline",
	});
}

export default Component;
