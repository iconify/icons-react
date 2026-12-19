import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aev07uumj.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/n/n1c301hqp.css';
import '../../css/t/twn52sbyv.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aev07uumj"/><path class="iej2f4b_j"/><path class="n1c301hqp"/><path class="twn52sbyv"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:language-square",
	});
}

export default Component;
