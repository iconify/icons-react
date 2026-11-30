import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dlmn5hb_m.css';
import '../../css/d/d1l9zybnu.css';
import '../../css/l/lymn1951z.css';
import '../../css/s/s7bcm8ban.css';
import '../../css/k/kpqx3kqbl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdrqa9bad" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dlmn5hb_m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d1l9zybnu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lymn1951z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s7bcm8ban"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kpqx3kqbl"/></g></mask><rect mask="url(#SVGdrqa9bad)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:ligature-filled",
	});
}

export default Component;
