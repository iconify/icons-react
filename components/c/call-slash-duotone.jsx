import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/a/aciymbc4v.css';
import '../../css/p/pblwszb4u.css';
import '../../css/q/q-l93-bwv.css';
import '../../css/n/nzna20bwb.css';
import '../../css/y/yk3p9_bjw.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="aciymbc4v"/><path class="pblwszb4u"/><path class="q-l93-bwv"/></g><path class="nzna20bwb"/><path class="yk3p9_bjw"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:call-slash-duotone",
	});
}

export default Component;
