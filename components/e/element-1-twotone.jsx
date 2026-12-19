import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/e/ezh3i34yg.css';
import '../../css/h/halwysfuu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dfdznmv6n"/><path class="ezh3i34yg"/><path class="halwysfuu"/></g>`,
		"fallback": "fmicon:element-1-twotone",
	});
}

export default Component;
