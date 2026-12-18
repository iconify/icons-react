import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yna2q4b-d.css';
import '../../css/i/ibnyzrior.css';
import '../../css/l/lmzy1ss3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yna2q4b-d"/><path class="ibnyzrior"/><path class="lmzy1ss3v"/></g>`,
		"fallback": "biskit:key-circle",
	});
}

export default Component;
