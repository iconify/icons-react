import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/u/uif0yx7ww.css';
import '../../css/u/u_ir3eb7t.css';
import '../../css/r/r-0evwa6s.css';
import '../../css/k/ko5m8cp9r.css';
import '../../css/l/lfbi3hbvk.css';
import '../../css/i/i8h83hbqq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbhWkKd1a" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/><path class="uif0yx7ww"/></mask><mask id="SVGD2vN7dIn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u_ir3eb7t"/></mask><g mask="url(#SVGbhWkKd1a)"><path class="r-0evwa6s"/></g><path class="ko5m8cp9r"/><path class="lfbi3hbvk"/><g mask="url(#SVGD2vN7dIn)"><path class="i8h83hbqq"/></g></g>`,
		"fallback": "kineticons:file-output-filled",
	});
}

export default Component;
