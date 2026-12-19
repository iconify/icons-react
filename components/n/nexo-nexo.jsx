import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/o1dc7yp8t.css';
import '../../css/u/ut0o-6brk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="o1dc7yp8t"/><path class="ut0o-6brk"/></g>`,
		"fallback": "fmicon:nexo-nexo",
	});
}

export default Component;
