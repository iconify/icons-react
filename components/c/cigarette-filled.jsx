import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/bqq8mm7dv.css';
import '../../css/n/nvx9_nbky.css';
import '../../css/k/kir5o712t.css';
import '../../css/c/c_egdubri.css';
import '../../css/d/dutuxbc7a.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGKQGG4clL" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bqq8mm7dv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nvx9_nbky"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kir5o712t"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c_egdubri"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dutuxbc7a"/></g></mask><rect mask="url(#SVGKQGG4clL)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:cigarette-filled",
	});
}

export default Component;
