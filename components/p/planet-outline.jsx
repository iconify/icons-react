import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/x/xy7siiblg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b_oy9obbq"/><path class="xy7siiblg"/></g>`,
		"fallback": "fmicon:planet-outline",
	});
}

export default Component;
