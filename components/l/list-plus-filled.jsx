import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/z/zpqeanbke.css';
import '../../css/q/qglsdwbfm.css';
import '../../css/v/vasg4w-gm.css';
import '../../css/x/x2sfcqbvg.css';
import '../../css/n/n-dhtrytr.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGeRZsGcmr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zpqeanbke"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qglsdwbfm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vasg4w-gm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x2sfcqbvg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n-dhtrytr"/></g></mask><rect mask="url(#SVGeRZsGcmr)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-plus-filled",
	});
}

export default Component;
