import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/x45kztbqs.css';
import '../../css/s/st7okebez.css';
import '../../css/l/l93teqj3m.css';
import '../../css/f/fqlosmtte.css';
import '../../css/w/w6u9pybsy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco x45kztbqs"/><path class="st7okebez wm-deco"/><path class="l93teqj3m wm-deco"/><path class="fqlosmtte"/><path class="w6u9pybsy"/></g>`,
		"fallback": "withicons:hand-grab-blueprint",
	});
}

export default Component;
