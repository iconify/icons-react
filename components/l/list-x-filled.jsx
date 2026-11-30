import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/t/twzqi_bfd.css';
import '../../css/k/k5t1os-zc.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGAZoMLdMd" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpqeanbke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qglsdwbfm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vasg4w-gm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="twzqi_bfd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k5t1os-zc"/></g></mask><rect mask="url(#SVGAZoMLdMd)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-x-filled",
	});
}

export default Component;
