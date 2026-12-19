import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m-c6nlbiz.css';
import '../../css/n/n52mgrb1s.css';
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
		"content": `<g class="hntgybcog"><path class="m-c6nlbiz"/><g class="n52mgrb1s"><path class="e8b7dcclo"/><path class="rfg9sihol"/></g></g>`,
		"fallback": "fmicon:home-trend-up-twotone",
	});
}

export default Component;
