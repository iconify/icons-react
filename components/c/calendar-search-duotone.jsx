import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v_cfbjyxl.css';
import '../../css/r/ruc1xpbgf.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/p/poh30abwb.css';
import '../../css/o/o53ipqneu.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="v_cfbjyxl"/><path class="ruc1xpbgf"/><path class="a8cyhwbdj"/><path class="poh30abwb"/><path class="o53ipqneu"/><path class="j835zw5-z"/><path class="q7kpryb3v"/><path class="ruc1xpbgf"/></g>`,
		"fallback": "kineticons:calendar-search-duotone",
	});
}

export default Component;
