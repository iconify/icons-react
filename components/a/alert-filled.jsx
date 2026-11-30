import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/ph7zxibhf.css';
import '../../css/z/z8pl0nviv.css';
import '../../css/r/r5o_dttka.css';
import '../../css/g/g3t-uacww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNC72ObnG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ph7zxibhf"/><path class="z8pl0nviv"/></mask><g mask="url(#SVGNC72ObnG)"><path class="r5o_dttka"/><path class="g3t-uacww"/></g></g>`,
		"fallback": "kineticons:alert-filled",
	});
}

export default Component;
