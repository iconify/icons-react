import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/ckmuszbxy.css';
import '../../css/c/c3zuuvknu.css';
import '../../css/r/r56dz_com.css';
import '../../css/m/mcd1xobeq.css';
import '../../css/u/u5wmu6hoi.css';
import '../../css/k/kghw9cbfr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPTQctblX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ckmuszbxy"/></mask><g mask="url(#SVGPTQctblX)"><path class="c3zuuvknu"/><path class="r56dz_com"/><path class="mcd1xobeq"/></g><path class="u5wmu6hoi"/><path class="kghw9cbfr"/></g>`,
		"fallback": "kineticons:file-search-corner-filled",
	});
}

export default Component;
