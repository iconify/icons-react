import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/gnxxtsbba.css';
import '../../css/h/hfu_veb1g.css';
import '../../css/x/xb4e38bnt.css';
import '../../css/t/t7ih5vt9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="gnxxtsbba"/><path class="hfu_veb1g"/><path class="xb4e38bnt"/><path class="t7ih5vt9o"/></g>`,
		"fallback": "fmicon:ethereum-eth",
	});
}

export default Component;
