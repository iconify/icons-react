import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdsuo_7cs.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/lqidv5bgk.css';
import '../../css/z/z3fkz75um.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vdsuo_7cs"/><g class="n52mgrb1s"><path class="lqidv5bgk"/><path class="z3fkz75um"/></g></g>`,
		"fallback": "fmicon:import-3-twotone",
	});
}

export default Component;
