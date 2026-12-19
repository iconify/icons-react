import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_k2bdccx.css';
import '../../css/n/nnxb4bbzl.css';
import '../../css/r/rsxmkuf-w.css';
import '../../css/r/rfg9sihol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i_k2bdccx"/><path class="nnxb4bbzl"/><path class="rsxmkuf-w"/><path class="rfg9sihol"/></g>`,
		"fallback": "fmicon:home-trend-up-broken",
	});
}

export default Component;
