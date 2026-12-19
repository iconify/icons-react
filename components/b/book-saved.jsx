import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tidgyybto.css';
import '../../css/o/oj7uxbvhy.css';
import '../../css/g/gpir_x_jl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tidgyybto"/><path class="oj7uxbvhy"/><path class="gpir_x_jl"/></g>`,
		"fallback": "fmicon:book-saved",
	});
}

export default Component;
