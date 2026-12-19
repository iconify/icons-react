import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uu17dac9b.css';
import '../../css/w/wdl-ttwhv.css';
import '../../css/r/rus8x7bib.css';
import '../../css/w/wauipmbrd.css';
import '../../css/b/bylp_sbyn.css';
import '../../css/g/g68o1aboi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uu17dac9b"/><path class="wdl-ttwhv"/><path class="rus8x7bib"/></g><path class="wauipmbrd"/><path class="bylp_sbyn"/><path class="g68o1aboi"/></g>`,
		"fallback": "fmicon:document-like-duotone",
	});
}

export default Component;
