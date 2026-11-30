import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/xd3y3ybdj.css';
import '../../css/b/b24ug_bos.css';
import '../../css/w/wpvlxfbkw.css';
import '../../css/i/iw7g_6bnz.css';
import '../../css/m/mganqen1a.css';
import '../../css/k/kxnaenbff.css';
import '../../css/i/i56zllbud.css';
import '../../css/y/ypxy5bb3f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQcHZMNaP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="xd3y3ybdj"/></mask><mask id="SVGReV1RkUW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="b24ug_bos"/></mask><g mask="url(#SVGQcHZMNaP)"><path class="wpvlxfbkw"/></g><g mask="url(#SVGReV1RkUW)"><path class="iw7g_6bnz"/></g><path class="mganqen1a"/><path class="kxnaenbff"/><path class="i56zllbud"/><path class="ypxy5bb3f"/></g>`,
		"fallback": "kineticons:layers-arrow-down-filled",
	});
}

export default Component;
