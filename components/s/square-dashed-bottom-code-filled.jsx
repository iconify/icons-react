import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/ok4k5fplu.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/c/c7mssqb1q.css';
import '../../css/a/a14rjhbhb.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGHW5akcsh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ok4k5fplu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mcy1d9ynx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c7mssqb1q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a14rjhbhb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pa_4e3bgz"/></g></mask><rect mask="url(#SVGHW5akcsh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:square-dashed-bottom-code-filled",
	});
}

export default Component;
