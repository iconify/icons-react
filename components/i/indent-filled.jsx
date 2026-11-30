import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bhft65rrh.css';
import '../../css/a/avp4t94gz.css';
import '../../css/n/nq8up6b6v.css';
import '../../css/z/ze_0rgqwd.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGmqG6qe0C" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bhft65rrh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="avp4t94gz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nq8up6b6v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ze_0rgqwd"/></g></mask><rect mask="url(#SVGmqG6qe0C)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:indent-filled",
	});
}

export default Component;
