import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g9wlzsbnt.css';
import '../../css/p/pan29-bdg.css';
import '../../css/u/uz2ffpepd.css';
import '../../css/a/abdykbc-r.css';
import '../../css/u/urdb21f-x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="g9wlzsbnt"/><rect class="pan29-bdg"/><rect class="uz2ffpepd"/><rect class="abdykbc-r"/><line x1="12.5" x2="12.5" y1="7" y2="21"/><path class="urdb21f-x"/></g>`,
		"fallback": "nodo:video-timeline",
	});
}

export default Component;
