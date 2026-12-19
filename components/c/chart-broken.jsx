import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qp9pfip5e.css';
import '../../css/q/qpew16_ya.css';
import '../../css/e/e53dvtbqd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qp9pfip5e"/><path class="qpew16_ya"/><path class="e53dvtbqd"/></g>`,
		"fallback": "fmicon:chart-broken",
	});
}

export default Component;
