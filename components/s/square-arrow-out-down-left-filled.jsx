import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/q/q71bc4b5k.css';
import '../../css/i/it21j7dwz.css';
import '../../css/t/t-dw_rbep.css';
import '../../css/y/yjl3e3ymu.css';
import '../../css/j/jmro34w7e.css';
import '../../css/f/fsv7g_bbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGvDmtNzMD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="q71bc4b5k"/></mask><mask id="SVGAFYC2h0Q" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="it21j7dwz"/></mask><g mask="url(#SVGvDmtNzMD)"><path class="t-dw_rbep"/></g><path class="yjl3e3ymu"/><g mask="url(#SVGAFYC2h0Q)"><path class="jmro34w7e"/></g><path class="fsv7g_bbj"/></g>`,
		"fallback": "kineticons:square-arrow-out-down-left-filled",
	});
}

export default Component;
