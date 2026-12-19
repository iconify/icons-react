import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/r/rs1vtqb0x.css';
import '../../css/o/ockvteb_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="rs1vtqb0x"/><path class="ockvteb_w"/></g>`,
		"fallback": "fmicon:folder-cloud-twotone",
	});
}

export default Component;
