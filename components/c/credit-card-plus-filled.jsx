import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vsmw2qbbk.css';
import '../../css/k/kfjoj9bfo.css';
import '../../css/c/cctv0ub7b.css';
import '../../css/p/pu_9kfu1u.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOJK4Scyf" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vsmw2qbbk"/><path class="kfjoj9bfo"/></mask><g mask="url(#SVGOJK4Scyf)"><path class="cctv0ub7b"/></g><path class="pu_9kfu1u"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/></g>`,
		"fallback": "kineticons:credit-card-plus-filled",
	});
}

export default Component;
