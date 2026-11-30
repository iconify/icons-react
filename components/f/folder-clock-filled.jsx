import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/runw2hbws.css';
import '../../css/e/ey5bt6bgb.css';
import '../../css/r/rqp9ptbmc.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/l/l9nbagnsi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKaAdgbsX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="runw2hbws"/></mask><g mask="url(#SVGKaAdgbsX)"><path class="ey5bt6bgb"/><path class="rqp9ptbmc"/><path class="tvo4jqbvm"/></g><path class="l9nbagnsi"/></g>`,
		"fallback": "kineticons:folder-clock-filled",
	});
}

export default Component;
