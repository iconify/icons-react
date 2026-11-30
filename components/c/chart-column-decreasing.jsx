import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zqasetbig.css';
import '../../css/a/axpbcy2ip.css';
import '../../css/v/vajax-0mf.css';
import '../../css/e/e7hvcz_yb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zqasetbig"/><path class="axpbcy2ip"/><path class="vajax-0mf"/><path class="e7hvcz_yb"/></g>`,
		"fallback": "kineticons:chart-column-decreasing",
	});
}

export default Component;
