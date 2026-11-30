import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/y/yzd5zqbds.css';
import '../../css/j/j3jvusbbr.css';
import '../../css/b/bro-cvv4o.css';
import '../../css/s/sqfdws_dg.css';
import '../../css/g/gu1dd9bid.css';
import '../../css/z/z_2i96p2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQhzm1f3b" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="yzd5zqbds"/></mask><g mask="url(#SVGQhzm1f3b)"><path class="j3jvusbbr"/><path class="bro-cvv4o"/><path class="sqfdws_dg"/></g><path class="gu1dd9bid"/><path class="z_2i96p2g"/></g>`,
		"fallback": "kineticons:image-minus-filled",
	});
}

export default Component;
