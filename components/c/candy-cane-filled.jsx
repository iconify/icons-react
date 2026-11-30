import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s_0cxubdi.css';
import '../../css/d/d_r-h4gbf.css';
import '../../css/d/duqrug1lf.css';
import '../../css/t/t0yvw2lxr.css';
import '../../css/e/evkasfl5h.css';
import '../../css/q/qihl12fdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGG7a4meAf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s_0cxubdi"/><path class="d_r-h4gbf"/><path class="duqrug1lf"/><path class="t0yvw2lxr"/></mask><g mask="url(#SVGG7a4meAf)"><path class="evkasfl5h"/><path class="qihl12fdp"/></g></g>`,
		"fallback": "kineticons:candy-cane-filled",
	});
}

export default Component;
