import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/raf2wqbrf.css';
import '../../css/q/qlr9v_bgk.css';
import '../../css/w/whzolsb9z.css';
import '../../css/f/fg6evyjap.css';
import '../../css/z/zn1z56q7p.css';
import '../../css/l/l6e2wzbuh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGjDwcVdEX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="raf2wqbrf"/></mask><mask id="SVGNFkXmdXl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="qlr9v_bgk"/></mask><g mask="url(#SVGjDwcVdEX)"><path class="whzolsb9z"/></g><path class="fg6evyjap"/><g mask="url(#SVGNFkXmdXl)"><path class="zn1z56q7p"/></g><path class="l6e2wzbuh"/></g>`,
		"fallback": "kineticons:square-arrow-out-up-left-filled",
	});
}

export default Component;
