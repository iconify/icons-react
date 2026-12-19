import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/e/ezrdh2bfe.css';
import '../../css/u/u4rmrxbzs.css';
import '../../css/m/mpm2foxat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="v7vqb1wyq"/><path class="ezrdh2bfe"/><path class="u4rmrxbzs"/><path class="mpm2foxat"/></g>`,
		"fallback": "fmicon:note-2-school-learning-broken",
	});
}

export default Component;
