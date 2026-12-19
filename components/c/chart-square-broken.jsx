import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/u/uyno2hbgf.css';
import '../../css/n/n_ydu6bge.css';
import '../../css/n/nfy1apbww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m5izxujgs"/><path class="uyno2hbgf"/><path class="n_ydu6bge"/><path class="nfy1apbww"/></g>`,
		"fallback": "fmicon:chart-square-broken",
	});
}

export default Component;
