import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rxgbi86sv.css';
import '../../css/c/clwj_bb6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rxgbi86sv"/><path class="clwj_bb6g"/></g>`,
		"fallback": "fmicon:flag-2",
	});
}

export default Component;
