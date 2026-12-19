import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/qc5untb6j.css';
import '../../css/k/ko_a3il9l.css';
import '../../css/f/f-4zqobgj.css';
import '../../css/m/mlf1-zczo.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="qc5untb6j"/><path class="ko_a3il9l"/><path class="f-4zqobgj"/><path class="mlf1-zczo"/><path class="e4huvq9ck"/></g>`,
		"fallback": "fmicon:lock-slash-bulk",
	});
}

export default Component;
