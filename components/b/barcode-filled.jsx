import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/e/el0n_ccnv.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/g/gtsw5xviq.css';
import '../../css/x/xao2ebc6f.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGdLfpnw6y" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nxab-kxlu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="el0n_ccnv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wew0vnk_n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gtsw5xviq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xao2ebc6f"/></g></mask><rect mask="url(#SVGdLfpnw6y)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:barcode-filled",
	});
}

export default Component;
