import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/ou2us5c6x.css';
import '../../css/s/sc7ayqbyd.css';
import '../../css/m/m9r07sbhm.css';
import '../../css/s/sm-3l3bqg.css';
import '../../css/f/fpdeugbvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG4YqXdc1T" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ou2us5c6x"/></mask><g mask="url(#SVG4YqXdc1T)"><path class="sc7ayqbyd"/><path class="m9r07sbhm"/><path class="sm-3l3bqg"/></g><path class="fpdeugbvx"/></g>`,
		"fallback": "kineticons:mouse-right-filled",
	});
}

export default Component;
