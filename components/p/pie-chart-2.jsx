import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r3rx3kbna.css';
import '../../css/q/qqotnib2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r3rx3kbna"/><path class="qqotnib2r"/></g>`,
		"fallback": "biskit:pie-chart-2",
	});
}

export default Component;
