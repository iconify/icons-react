import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/va2o9sycn.css';
import '../../css/a/asf-6wbmc.css';
import '../../css/k/k0b4uwb-f.css';
import '../../css/s/sfqqejbzg.css';
import '../../css/c/ciz_jybrh.css';
import '../../css/j/jm23gtdgm.css';
import '../../css/w/w55uj42bn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGfTC4wcmD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="va2o9sycn"/></mask><mask id="SVGNtE9HexL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="asf-6wbmc"/></mask><g mask="url(#SVGfTC4wcmD)"><path class="k0b4uwb-f"/></g><path class="sfqqejbzg"/><path class="ciz_jybrh"/><path class="jm23gtdgm"/><g mask="url(#SVGNtE9HexL)"><path class="w55uj42bn"/></g></g>`,
		"fallback": "kineticons:hamburger-filled",
	});
}

export default Component;
