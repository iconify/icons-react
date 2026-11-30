import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j8u59ubth.css';
import '../../css/p/pm401eb5x.css';
import '../../css/l/lutw4bu4s.css';
import '../../css/k/km77n5okb.css';
import '../../css/c/cam5-dzas.css';
import '../../css/c/c2dvy5bdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGcIlWyTKI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j8u59ubth"/><path class="pm401eb5x"/><path class="lutw4bu4s"/><path class="km77n5okb"/></mask><g mask="url(#SVGcIlWyTKI)"><path class="cam5-dzas"/><path class="c2dvy5bdn"/></g></g>`,
		"fallback": "kineticons:sticker-filled",
	});
}

export default Component;
