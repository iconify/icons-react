import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/o/of-1o4gcl.css';
import '../../css/w/w4c_oib4u.css';
import '../../css/o/ouu8mcc3g.css';
import '../../css/e/e-jyb6mne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="of-1o4gcl"/><path class="w4c_oib4u"/><path class="ouu8mcc3g"/><path class="e-jyb6mne"/></g>`,
		"fallback": "biskit:movie-download",
	});
}

export default Component;
