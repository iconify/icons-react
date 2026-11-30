import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/r/rt8yf3c3r.css';
import '../../css/z/zhjtmfbrj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGG8uDVcZe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rt8yf3c3r"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zhjtmfbrj"/></g></mask><rect mask="url(#SVGG8uDVcZe)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chevron-last-filled",
	});
}

export default Component;
