import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqqxr_3jg.css';
import '../../css/c/ct5dvx3vn.css';
import '../../css/j/jhw0bq9mg.css';
import '../../css/n/n22jitknr.css';
import '../../css/j/j-ajxg53r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tqqxr_3jg"/><path class="ct5dvx3vn"/><path class="jhw0bq9mg"/><path class="n22jitknr"/><path class="j-ajxg53r"/></g>`,
		"fallback": "fmicon:python",
	});
}

export default Component;
