import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rh7zydnfo.css';
import '../../css/y/yk4esk9rv.css';
import '../../css/m/mg149ac8a.css';
import '../../css/a/asi6h5wiw.css';
import '../../css/z/zrsj1cc7l.css';
import '../../css/f/fz021w6rm.css';
import '../../css/g/g474xzbms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGki3cP1rK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rh7zydnfo"/><path class="yk4esk9rv"/></mask><g mask="url(#SVGki3cP1rK)"><path class="mg149ac8a"/><path class="asi6h5wiw"/></g><path class="zrsj1cc7l"/><path class="fz021w6rm"/><path class="g474xzbms"/></g>`,
		"fallback": "kineticons:router-filled",
	});
}

export default Component;
