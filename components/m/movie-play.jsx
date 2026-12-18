import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/z/znr_uabbk.css';
import '../../css/o/oyym5lb_e.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="znr_uabbk"/><path class="oyym5lb_e"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:movie-play",
	});
}

export default Component;
