import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/h57ty2tmc.css';
import '../../css/w/wc-mkpb2s.css';
import '../../css/s/s1lhljb_q.css';
import '../../css/z/zfiv_1bjp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="h57ty2tmc"/><path class="wc-mkpb2s"/><path class="s1lhljb_q"/><path class="zfiv_1bjp"/></g>`,
		"fallback": "fmicon:cloud-sunny-twotone",
	});
}

export default Component;
