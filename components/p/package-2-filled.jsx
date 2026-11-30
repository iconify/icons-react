import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hnk6tlbyl.css';
import '../../css/p/psrj7np1j.css';
import '../../css/d/dn1grjbur.css';
import '../../css/f/f3pjwobct.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNERTOcut" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hnk6tlbyl"/><path class="psrj7np1j"/></mask><g mask="url(#SVGNERTOcut)"><path class="dn1grjbur"/><path class="f3pjwobct"/></g></g>`,
		"fallback": "kineticons:package-2-filled",
	});
}

export default Component;
