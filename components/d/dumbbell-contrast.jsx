import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/m/mh2mr__tb.css';
import '../../css/q/q8afdf9lo.css';
import '../../css/y/y1v98ysst.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="mh2mr__tb"/><path class="q8afdf9lo"/></g><path class="y1v98ysst"/>`,
		"fallback": "pikaicons:dumbbell-contrast",
	});
}

export default Component;
