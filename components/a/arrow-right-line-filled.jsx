import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/mqzza6b1l.css';
import '../../css/d/das20s2ez.css';
import '../../css/x/xao2ebc6f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9wFaDcqm" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mqzza6b1l"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="das20s2ez"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xao2ebc6f"/></g></mask><rect mask="url(#SVG9wFaDcqm)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-right-line-filled",
	});
}

export default Component;
