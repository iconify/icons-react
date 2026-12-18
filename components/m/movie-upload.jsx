import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/o/of-1o4gcl.css';
import '../../css/i/ieso0_b5c.css';
import '../../css/y/yxvldibep.css';
import '../../css/e/e-jyb6mne.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="of-1o4gcl"/><path class="ieso0_b5c"/><path class="yxvldibep"/><path class="e-jyb6mne"/></g>`,
		"fallback": "biskit:movie-upload",
	});
}

export default Component;
