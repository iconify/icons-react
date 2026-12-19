import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nphye9j3p.css';
import '../../css/d/defn0tzoq.css';
import '../../css/a/ae0w77bjb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nphye9j3p"/><path class="defn0tzoq"/><path class="ae0w77bjb"/></g>`,
		"fallback": "fmicon:warning-2-outline",
	});
}

export default Component;
