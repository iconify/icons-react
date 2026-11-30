import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pkrxv4k9a.css';
import '../../css/p/pv-hyjb6k.css';
import '../../css/z/z2kaosbtn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGC7EPcwV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pkrxv4k9a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pv-hyjb6k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z2kaosbtn"/></g></mask><rect mask="url(#SVGGC7EPcwV)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:lasso-filled",
	});
}

export default Component;
