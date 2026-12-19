import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ummrpi3_i.css';
import '../../css/g/g13khiwoj.css';
import '../../css/v/vozcesjlh.css';
import '../../css/o/otdlpacqf.css';
import '../../css/s/sfpbihbar.css';
import '../../css/p/phqqslbwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ummrpi3_i"/><path class="g13khiwoj"/><path class="vozcesjlh"/></g><path class="otdlpacqf"/><path class="sfpbihbar"/><path class="phqqslbwn"/></g>`,
		"fallback": "fmicon:wing-wing-duotone",
	});
}

export default Component;
