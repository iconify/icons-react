import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uyno2hbgf.css';
import '../../css/v/v4hicqboa.css';
import '../../css/n/nfy1apbww.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uyno2hbgf"/><path class="v4hicqboa"/><path class="nfy1apbww"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:chart-square",
	});
}

export default Component;
