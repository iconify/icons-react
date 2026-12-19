import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cdm75-jwr.css';
import '../../css/n/ni69vcbga.css';
import '../../css/c/ce5pd8xay.css';
import '../../css/m/mz-sq6bxa.css';
import '../../css/u/uqm649lxn.css';
import '../../css/h/ht2y5jbjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cdm75-jwr"/><path class="ni69vcbga"/><path class="ce5pd8xay"/><path class="mz-sq6bxa"/><path class="uqm649lxn"/><path class="ht2y5jbjq"/></g>`,
		"fallback": "fmicon:people-broken",
	});
}

export default Component;
