import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sj763fa4j.css';
import '../../css/m/mln6_4b4f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGqNOaecAk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sj763fa4j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mln6_4b4f"/></g></mask><rect mask="url(#SVGqNOaecAk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:globe-check-filled",
	});
}

export default Component;
