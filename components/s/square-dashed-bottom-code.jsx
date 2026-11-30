import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ok4k5fplu.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/c/c7mssqb1q.css';
import '../../css/a/a14rjhbhb.css';
import '../../css/p/pa_4e3bgz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ok4k5fplu"/><path class="mcy1d9ynx"/><path class="c7mssqb1q"/><path class="a14rjhbhb"/><path class="pa_4e3bgz"/></g>`,
		"fallback": "kineticons:square-dashed-bottom-code",
	});
}

export default Component;
