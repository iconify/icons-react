import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hioevmo2b.css';
import '../../css/l/lhe-p1i6v.css';
import '../../css/p/puz6sfwgp.css';
import '../../css/s/sy8it_bih.css';
import '../../css/z/zwkom_bpq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGIHfLjnZw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hioevmo2b"/><path class="lhe-p1i6v"/></mask><g mask="url(#SVGIHfLjnZw)"><path class="puz6sfwgp"/><path class="sy8it_bih"/></g><path class="zwkom_bpq"/></g>`,
		"fallback": "kineticons:traffic-cone-filled",
	});
}

export default Component;
