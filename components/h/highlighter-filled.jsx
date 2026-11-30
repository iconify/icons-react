import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/j8njhabyg.css';
import '../../css/v/vr-5bobvd.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjYqlGbAQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j8njhabyg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vr-5bobvd"/></g></mask><rect mask="url(#SVGjYqlGbAQ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:highlighter-filled",
	});
}

export default Component;
