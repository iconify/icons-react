import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c6ngufb1g.css';
import '../../css/u/uwtbwz93c.css';
import '../../css/r/ribh7rbmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c6ngufb1g"/><path class="uwtbwz93c"/><path class="ribh7rbmo"/></g>`,
		"fallback": "fmicon:export-outline",
	});
}

export default Component;
