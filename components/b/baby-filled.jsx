import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/r39v0ua1d.css';
import '../../css/i/iu4ehab8o.css';
import '../../css/b/bfh_mub2d.css';
import '../../css/y/y8qc9ll5l.css';
import '../../css/s/s38pnvb8x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGuiaHfdjE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="r39v0ua1d"/><path class="iu4ehab8o"/><path class="bfh_mub2d"/></mask><g mask="url(#SVGuiaHfdjE)"><path class="y8qc9ll5l"/></g><path class="s38pnvb8x"/></g>`,
		"fallback": "kineticons:baby-filled",
	});
}

export default Component;
