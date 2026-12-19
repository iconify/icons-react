import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jwpu0rbub.css';
import '../../css/k/knv057bvh.css';
import '../../css/y/y0-cvsbpf.css';
import '../../css/k/k8gt8ib7o.css';
import '../../css/d/dx9jofb0p.css';
import '../../css/p/pzormq5gj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jwpu0rbub"/><path class="knv057bvh"/><path class="y0-cvsbpf"/><path class="k8gt8ib7o"/><path class="dx9jofb0p"/><path class="pzormq5gj"/></g>`,
		"fallback": "fmicon:keyboard-open-broken",
	});
}

export default Component;
