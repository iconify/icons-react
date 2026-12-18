import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_g6ugbsj.css';
import '../../css/t/t-psczbqj.css';
import '../../css/r/r5in_tbws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e_g6ugbsj"/><path class="t-psczbqj"/><path class="r5in_tbws"/></g>`,
		"fallback": "biskit:rainbow",
	});
}

export default Component;
