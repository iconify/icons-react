import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7j1yobtb.css';
import '../../css/f/fku5dxfsj.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/i/ieqmt1byn.css';
import '../../css/m/m8txovbwy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q7j1yobtb"/><path class="fku5dxfsj"/><path class="fedpg_vtg"/><path class="ieqmt1byn"/><path class="m8txovbwy"/></g>`,
		"fallback": "fmicon:textalign-justifyright-broken",
	});
}

export default Component;
