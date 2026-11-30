import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pb3n620ay.css';
import '../../css/v/v97oa84as.css';
import '../../css/j/j6763ib0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pb3n620ay"/><path class="v97oa84as"/><path class="j6763ib0i"/></g>`,
		"fallback": "iconaut:align-horizontal-justify-end",
	});
}

export default Component;
