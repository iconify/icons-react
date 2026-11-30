import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zibzhcckv.css';
import '../../css/u/ug2kpfbgi.css';
import '../../css/f/fdzkaeb7i.css';
import '../../css/p/pwffmtb4e.css';
import '../../css/k/kdhzq9elx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGWwDt3dsp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zibzhcckv"/><path class="ug2kpfbgi"/><path class="fdzkaeb7i"/></mask><g mask="url(#SVGWwDt3dsp)"><path class="pwffmtb4e"/><path class="kdhzq9elx"/></g></g>`,
		"fallback": "kineticons:folder-kanban-filled",
	});
}

export default Component;
