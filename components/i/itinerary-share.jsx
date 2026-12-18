import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/os8a_mbwh.css';
import '../../css/n/n5ttbdf2x.css';
import '../../css/t/tfbaulwnm.css';
import '../../css/l/lp4n6cbea.css';
import '../../css/v/vxvngd_fw.css';
import '../../css/f/f478ncj2o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="os8a_mbwh"/><circle class="n5ttbdf2x"/><circle class="tfbaulwnm"/><circle class="lp4n6cbea"/><path class="vxvngd_fw"/><line x1="12" x2="16.5" y1="6.75" y2="6.75"/><path class="f478ncj2o"/></g>`,
		"fallback": "nodo:itinerary-share",
	});
}

export default Component;
