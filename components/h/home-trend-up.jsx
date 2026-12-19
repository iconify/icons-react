import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/e/e8b7dcclo.css';
import '../../css/r/rfg9sihol.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m-c6nlbiz"/><path class="e8b7dcclo"/><path class="rfg9sihol"/></g>`,
		"fallback": "fmicon:home-trend-up",
	});
}

export default Component;
