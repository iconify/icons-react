import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/t/tu1vc7bfc.css';
import '../../css/y/yyswytbkd.css';
import '../../css/b/bqih12bwn.css';
import '../../css/q/qb_upbbvc.css';
import '../../css/c/cxjf4bc6z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGA8k1weCn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="tu1vc7bfc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yyswytbkd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bqih12bwn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="qb_upbbvc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cxjf4bc6z"/></g></mask><rect mask="url(#SVGA8k1weCn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:refresh-ccw-dot-filled",
	});
}

export default Component;
