import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/dsu9tz82r.css';
import '../../css/j/jg3z3abdg.css';
import '../../css/v/vxlv_cchq.css';
import '../../css/x/x64w0obso.css';
import '../../css/s/sfje7nwev.css';
import '../../css/m/mh25sccbi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="dsu9tz82r"/><path class="jg3z3abdg"/><path class="vxlv_cchq"/><path class="x64w0obso"/><path class="sfje7nwev"/><path class="mh25sccbi"/></g>`,
		"fallback": "kineticons:move-vertical-duotone",
	});
}

export default Component;
