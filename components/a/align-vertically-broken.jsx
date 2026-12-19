import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/q--ab44qw.css';
import '../../css/h/hufqh1knm.css';
import '../../css/c/c0pahwbkm.css';
import '../../css/o/ohctf_btl.css';
import '../../css/u/utb186ucq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="q--ab44qw"/><path class="hufqh1knm"/><path class="c0pahwbkm"/><path class="ohctf_btl"/><path class="utb186ucq"/></g>`,
		"fallback": "fmicon:align-vertically-broken",
	});
}

export default Component;
