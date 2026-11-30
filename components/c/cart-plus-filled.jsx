import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/lb-aoir-c.css';
import '../../css/p/p8wmj2bct.css';
import '../../css/s/s-5cm5t4w.css';
import '../../css/j/ja7qjspfz.css';
import '../../css/k/k1mceac4v.css';
import '../../css/g/gyrh34b9h.css';
import '../../css/w/w47-mzbio.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSs3N8cdh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lb-aoir-c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p8wmj2bct"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s-5cm5t4w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ja7qjspfz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k1mceac4v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gyrh34b9h"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w47-mzbio"/></g></mask><rect mask="url(#SVGSs3N8cdh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:cart-plus-filled",
	});
}

export default Component;
