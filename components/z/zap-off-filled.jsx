import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/hltj-cyoq.css';
import '../../css/h/hnx-hhbrk.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/k/kdxyuyb3o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGplOq1d2U" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hltj-cyoq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hnx-hhbrk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kdxyuyb3o"/></g></mask><rect mask="url(#SVGplOq1d2U)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:zap-off-filled",
	});
}

export default Component;
