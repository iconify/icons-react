import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dm2mr_bpw.css';
import '../../css/r/rh9_mpb3r.css';
import '../../css/m/m-j9a-dpc.css';
import '../../css/q/qkllh3m2d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dm2mr_bpw"/><path class="rh9_mpb3r"/><path class="m-j9a-dpc"/><path class="qkllh3m2d"/></g>`,
		"fallback": "fmicon:wifi-square-twotone",
	});
}

export default Component;
