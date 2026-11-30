import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/py-5qbb1r.css';
import '../../css/b/b2awq0wsf.css';
import '../../css/e/ersdw8b_f.css';
import '../../css/x/xyqmkdcby.css';
import '../../css/e/enuqjidst.css';
import '../../css/t/t-6ok1jbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="py-5qbb1r"/><path class="b2awq0wsf"/><path class="ersdw8b_f"/><path class="xyqmkdcby"/><path class="enuqjidst"/><path class="t-6ok1jbi"/></g>`,
		"fallback": "kineticons:syringe",
	});
}

export default Component;
