import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w1bxx9b-o.css';
import '../../css/x/xtd2ox0io.css';
import '../../css/r/r19yuzbka.css';
import '../../css/r/rqp9ptbmc.css';
import '../../css/t/tvo4jqbvm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTrzwidAI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w1bxx9b-o"/></mask><g mask="url(#SVGTrzwidAI)"><path class="xtd2ox0io"/><path class="r19yuzbka"/><path class="rqp9ptbmc"/><path class="tvo4jqbvm"/></g></g>`,
		"fallback": "kineticons:mouse-pointer-ban-filled",
	});
}

export default Component;
