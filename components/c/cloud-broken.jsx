import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/s1lhljb_q.css';
import '../../css/z/z5t_ofjhr.css';
import '../../css/x/xx24mobxp.css';
import '../../css/a/a6ffklbua.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="s1lhljb_q"/><path class="z5t_ofjhr"/><path class="xx24mobxp"/><path class="a6ffklbua"/></g>`,
		"fallback": "fmicon:cloud-broken",
	});
}

export default Component;
