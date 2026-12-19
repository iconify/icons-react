import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m2q5b8bds.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/a/a8wk8_btb.css';
import '../../css/n/n4fpe_2_v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m2q5b8bds"/><path class="ry34b0v8g"/><path class="a8wk8_btb"/><path class="n4fpe_2_v"/></g>`,
		"fallback": "fmicon:note",
	});
}

export default Component;
