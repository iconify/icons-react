import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/v432c8b-c.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/j/jkzz9xjfs.css';
import '../../css/d/dmf-ucc8f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGGhRVodOt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="v432c8b-c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hm0k6vjes"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jkzz9xjfs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dmf-ucc8f"/></g></mask><rect mask="url(#SVGGhRVodOt)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:stroke-line-cap-square-filled",
	});
}

export default Component;
