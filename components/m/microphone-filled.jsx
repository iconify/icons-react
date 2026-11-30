import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lr02_ebwb.css';
import '../../css/b/byaulp4rx.css';
import '../../css/r/rbhjlsbao.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKeIe7c2h" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lr02_ebwb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="byaulp4rx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rbhjlsbao"/></g></mask><rect mask="url(#SVGKeIe7c2h)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:microphone-filled",
	});
}

export default Component;
