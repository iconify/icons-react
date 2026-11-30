import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/t_v7y5b8c.css';
import '../../css/y/y4f5cjt7t.css';
import '../../css/x/xyj-l9cjp.css';
import '../../css/q/qragurbre.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1rkOSb6R" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t_v7y5b8c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y4f5cjt7t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xyj-l9cjp"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qragurbre"/></g></mask><rect mask="url(#SVG1rkOSb6R)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:layout-arrow-right-filled",
	});
}

export default Component;
