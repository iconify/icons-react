import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f52rwqbnh.css';
import '../../css/u/uh9wy2s1f.css';
import '../../css/k/k-8309blu.css';
import '../../css/q/qgwaaqqva.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f52rwqbnh"/><path class="uh9wy2s1f"/><path class="k-8309blu"/><path class="qgwaaqqva"/></g>`,
		"fallback": "fmicon:wallet-3",
	});
}

export default Component;
