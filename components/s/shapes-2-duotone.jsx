import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/abrumfj2g.css';
import '../../css/w/wcb_37byu.css';
import '../../css/w/w9j00dbdb.css';
import '../../css/s/sdr7fjppu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="abrumfj2g"/><path class="wcb_37byu"/></g><path class="w9j00dbdb"/><path class="sdr7fjppu"/></g>`,
		"fallback": "fmicon:shapes-2-duotone",
	});
}

export default Component;
