import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zrw8dgb9v.css';
import '../../css/t/t__kutbeu.css';
import '../../css/h/hmohude2u.css';
import '../../css/e/ey45k9b5w.css';
import '../../css/f/fsc2y0boq.css';
import '../../css/q/qtj-xccdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGE8xIXdOO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zrw8dgb9v"/></mask><mask id="SVG9KTH0ckB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="t__kutbeu"/></mask><g mask="url(#SVGE8xIXdOO)"><path class="hmohude2u"/></g><path class="ey45k9b5w"/><g mask="url(#SVG9KTH0ckB)"><path class="fsc2y0boq"/></g><path class="qtj-xccdg"/></g>`,
		"fallback": "kineticons:square-arrow-out-up-right-filled",
	});
}

export default Component;
