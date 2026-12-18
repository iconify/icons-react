import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/f64vrwblw.css';
import '../../css/u/ub43kfjgk.css';
import '../../css/f/fowo-6w1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="f64vrwblw"/><path class="ub43kfjgk"/><path class="fowo-6w1j"/></g>`,
		"fallback": "biskit:user-square",
	});
}

export default Component;
