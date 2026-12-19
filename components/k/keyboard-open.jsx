import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i10bpib3j.css';
import '../../css/k/knv057bvh.css';
import '../../css/y/y0-cvsbpf.css';
import '../../css/k/k8gt8ib7o.css';
import '../../css/b/b52nx7szf.css';
import '../../css/b/br5jn-cqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i10bpib3j"/><path class="knv057bvh"/><path class="y0-cvsbpf"/><path class="k8gt8ib7o"/><path class="b52nx7szf"/><path class="br5jn-cqv"/></g>`,
		"fallback": "fmicon:keyboard-open",
	});
}

export default Component;
