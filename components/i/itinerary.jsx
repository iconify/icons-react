import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/n/n5ttbdf2x.css';
import '../../css/t/tfbaulwnm.css';
import '../../css/l/lp4n6cbea.css';
import '../../css/v/vxvngd_fw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r74nz77gr"/><circle class="n5ttbdf2x"/><circle class="tfbaulwnm"/><circle class="lp4n6cbea"/><path class="vxvngd_fw"/><line x1="12" x2="16.5" y1="6.75" y2="6.75"/><line x1="12" x2="16.5" y1="12" y2="12"/><line x1="12" x2="15" y1="17.25" y2="17.25"/></g>`,
		"fallback": "nodo:itinerary",
	});
}

export default Component;
