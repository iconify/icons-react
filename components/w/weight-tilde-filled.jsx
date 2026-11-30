import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/p5rx7i7gx.css';
import '../../css/i/ihfpx0b2l.css';
import '../../css/r/rl_p2s3kc.css';
import '../../css/u/uqjb9u2gl.css';
import '../../css/c/cg23_2b5x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQSeBAEJz" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="p5rx7i7gx"/></mask><g mask="url(#SVGQSeBAEJz)"><path class="ihfpx0b2l"/><path class="rl_p2s3kc"/><path class="uqjb9u2gl"/><path class="cg23_2b5x"/></g></g>`,
		"fallback": "kineticons:weight-tilde-filled",
	});
}

export default Component;
