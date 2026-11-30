import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pi_6gwcma.css';
import '../../css/t/tp561pbmx.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/p/p1uo4pwjj.css';
import '../../css/a/azswvzbma.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pi_6gwcma"/><path class="tp561pbmx"/><path class="sxs-rfblv"/><path class="p1uo4pwjj"/><path class="azswvzbma"/></g>`,
		"fallback": "kineticons:camera-off-duotone",
	});
}

export default Component;
