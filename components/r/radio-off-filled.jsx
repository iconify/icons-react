import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wmddzzbkw.css';
import '../../css/n/nhb-ubc3a.css';
import '../../css/w/wxonuhb6d.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/o/oscfbdt-k.css';
import '../../css/b/b97zolbna.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGYGYSbdEG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wmddzzbkw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nhb-ubc3a"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wxonuhb6d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxs-rfblv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oscfbdt-k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="b97zolbna"/></g></mask><rect mask="url(#SVGYGYSbdEG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:radio-off-filled",
	});
}

export default Component;
