import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/j-ovddc3o.css';
import '../../css/b/bxnlxrsip.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/v/vfatv1q-e.css';
import '../../css/i/ieo6kn84w.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGshMvVd7K" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j-ovddc3o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxnlxrsip"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vfatv1q-e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ieo6kn84w"/></g></mask><rect mask="url(#SVGshMvVd7K)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:headphone-off-filled",
	});
}

export default Component;
