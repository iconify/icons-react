import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bxydvmbwg.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/i/ias1u2bbq.css';
import '../../css/o/oyjqk5bct.css';
import '../../css/w/wmkfppbjl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoKVuQcfF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bxydvmbwg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p8wmj2bct"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ias1u2bbq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oyjqk5bct"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wmkfppbjl"/></g></mask><rect mask="url(#SVGoKVuQcfF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:globe-plus-filled",
	});
}

export default Component;
