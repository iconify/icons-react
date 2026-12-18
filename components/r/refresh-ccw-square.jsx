import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwrpf6i3v.css';
import '../../css/k/kp553ub2a.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="mwrpf6i3v"/><path class="kp553ub2a"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:refresh-ccw-square",
	});
}

export default Component;
