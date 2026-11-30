import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l1pr9vbaa.css';
import '../../css/c/ck3rcgbtb.css';
import '../../css/q/qo6t2np7w.css';
import '../../css/a/ax0y5yb0y.css';
import '../../css/l/loqok0bdg.css';
import '../../css/w/wvg4ydbao.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBY8Bszwb" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l1pr9vbaa"/></mask><g mask="url(#SVGBY8Bszwb)"><path class="ck3rcgbtb"/><path class="qo6t2np7w"/><path class="ax0y5yb0y"/></g><path class="loqok0bdg"/><path class="wvg4ydbao"/></g>`,
		"fallback": "kineticons:chess-bishop-filled",
	});
}

export default Component;
