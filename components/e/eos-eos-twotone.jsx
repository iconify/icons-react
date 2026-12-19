import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/opgeo683g.css';
import '../../css/v/vdpmfibfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="opgeo683g"/><path class="vdpmfibfk"/></g>`,
		"fallback": "fmicon:eos-eos-twotone",
	});
}

export default Component;
