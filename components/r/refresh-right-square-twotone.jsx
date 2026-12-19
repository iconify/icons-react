import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/u/u1sfxou2p.css';
import '../../css/u/uk_i23i_m.css';
import '../../css/r/rvyhe36ep.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="u1sfxou2p"/><path class="uk_i23i_m"/><path class="rvyhe36ep"/></g></g>`,
		"fallback": "fmicon:refresh-right-square-twotone",
	});
}

export default Component;
