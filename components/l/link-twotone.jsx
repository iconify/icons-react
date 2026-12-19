import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/k1acnobav.css';
import '../../css/v/vigp6fb8l.css';
import '../../css/b/bifa4kbol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="k1acnobav"/><path class="vigp6fb8l"/><path class="bifa4kbol"/></g>`,
		"fallback": "fmicon:link-twotone",
	});
}

export default Component;
