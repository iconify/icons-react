import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/k/knbf89bex.css';
import '../../css/c/ck_pxomsp.css';
import '../../css/o/oer5h_b6t.css';
import '../../css/h/h_yaczbmm.css';
import '../../css/b/bz3g51_fv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="knbf89bex"/><path class="ck_pxomsp"/><path class="oer5h_b6t"/><path class="h_yaczbmm"/><path class="bz3g51_fv"/></g>`,
		"fallback": "kineticons:id-card-lanyard-duotone",
	});
}

export default Component;
