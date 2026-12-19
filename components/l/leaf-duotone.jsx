import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lauh11bsv.css';
import '../../css/x/x5ou84b_d.css';
import '../../css/m/mds7mnb2k.css';
import '../../css/z/zdkh7nbrt.css';
import '../../css/h/hxu84rnai.css';
import '../../css/l/lz_63ebms.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lauh11bsv"/><path class="x5ou84b_d"/><path class="mds7mnb2k"/></g><path class="zdkh7nbrt"/><path class="hxu84rnai"/><path class="lz_63ebms"/></g>`,
		"fallback": "fmicon:leaf-duotone",
	});
}

export default Component;
