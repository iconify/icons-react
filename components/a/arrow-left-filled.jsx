import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/yi-chbbav.css';
import '../../css/r/r_v3pmbvg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGL6Qzye2J" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yi-chbbav"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r_v3pmbvg"/></g></mask><rect mask="url(#SVGL6Qzye2J)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-left-filled",
	});
}

export default Component;
