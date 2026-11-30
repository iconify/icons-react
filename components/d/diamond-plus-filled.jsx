import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/a/a3m2pkb3o.css';
import '../../css/m/myh6kbc8e.css';
import '../../css/e/ev9lb_bjn.css';
import '../../css/v/v__5rbcsb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGop7QyCNl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="a3m2pkb3o"/><path class="myh6kbc8e"/></mask><g mask="url(#SVGop7QyCNl)"><path class="ev9lb_bjn"/><path class="v__5rbcsb"/></g></g>`,
		"fallback": "kineticons:diamond-plus-filled",
	});
}

export default Component;
