import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/g80ok4j4w.css';
import '../../css/h/hidttsbzv.css';
import '../../css/n/n7l4mtbvn.css';
import '../../css/x/x9ucdkb3e.css';
import '../../css/c/c7je1wpje.css';
import '../../css/g/g_f083bxb.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGl4sqcbZh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g80ok4j4w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hidttsbzv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n7l4mtbvn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x9ucdkb3e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c7je1wpje"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g_f083bxb"/></g></mask><rect mask="url(#SVGl4sqcbZh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:group-select-filled",
	});
}

export default Component;
