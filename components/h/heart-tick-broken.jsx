import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fq_u95brz.css';
import '../../css/k/krmq4qhxe.css';
import '../../css/b/bfvya0bpg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fq_u95brz"/><path class="krmq4qhxe"/><path class="bfvya0bpg"/></g>`,
		"fallback": "fmicon:heart-tick-broken",
	});
}

export default Component;
