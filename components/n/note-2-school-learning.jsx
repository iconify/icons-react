import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vz3t3ybuh.css';
import '../../css/v/v7vqb1wyq.css';
import '../../css/e/ezrdh2bfe.css';
import '../../css/u/u4rmrxbzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vz3t3ybuh"/><path class="v7vqb1wyq"/><path class="ezrdh2bfe"/><path class="u4rmrxbzs"/></g>`,
		"fallback": "fmicon:note-2-school-learning",
	});
}

export default Component;
