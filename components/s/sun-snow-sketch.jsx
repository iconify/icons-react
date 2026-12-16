import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l2u-0zbpo.css';
import '../../css/s/sz4szq43x.css';
import '../../css/t/t8z1zzb7g.css';
import '../../css/t/ts8rdcbfp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="l2u-0zbpo"/><path class="sz4szq43x wm-a"/><path class="t8z1zzb7g wm-k"/><path class="ts8rdcbfp wm-a"/></g>`,
		"fallback": "withicons:sun-snow-sketch",
	});
}

export default Component;
