import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/aev07uumj.css';
import '../../css/i/iej2f4b_j.css';
import '../../css/n/n1c301hqp.css';
import '../../css/t/twn52sbyv.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="aev07uumj"/><path class="iej2f4b_j"/><path class="n1c301hqp"/><path class="twn52sbyv"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:language-circle-broken",
	});
}

export default Component;
