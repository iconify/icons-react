import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/m/mfdcuccki.css';
import '../../css/i/iwlotjb8n.css';
import '../../css/g/gzu2j9bme.css';
import '../../css/l/lamssnihi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMRZB4DMe" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mfdcuccki"/><path class="iwlotjb8n"/></mask><g mask="url(#SVGMRZB4DMe)"><path class="gzu2j9bme"/><path class="lamssnihi"/></g></g>`,
		"fallback": "kineticons:octagon-pause-filled",
	});
}

export default Component;
