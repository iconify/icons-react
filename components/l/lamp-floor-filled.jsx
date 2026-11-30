import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/og5_9h0jm.css';
import '../../css/u/unkbp9bdu.css';
import '../../css/k/kj-obfgou.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMkZdabsG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="og5_9h0jm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="unkbp9bdu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kj-obfgou"/></g></mask><rect mask="url(#SVGMkZdabsG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:lamp-floor-filled",
	});
}

export default Component;
