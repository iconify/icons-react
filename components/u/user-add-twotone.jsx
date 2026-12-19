import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q1gvnkeuc.css';
import '../../css/p/ps2dz-bpf.css';
import '../../css/y/yhxvt_bwq.css';
import '../../css/l/l4lojhqug.css';
import '../../css/n/n1zkwjb4b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q1gvnkeuc"/><path class="ps2dz-bpf"/><path class="yhxvt_bwq"/><path class="l4lojhqug"/><path class="n1zkwjb4b"/></g>`,
		"fallback": "fmicon:user-add-twotone",
	});
}

export default Component;
