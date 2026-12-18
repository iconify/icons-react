import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jncajpesr.css';
import '../../css/m/mgw4dob_b.css';
import '../../css/s/s_ljy186k.css';
import '../../css/q/qmnzekebw.css';
import '../../css/e/e3jrpbb0k.css';
import '../../css/z/zfpylgbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jncajpesr"/><path class="mgw4dob_b"/><path class="s_ljy186k"/><path class="qmnzekebw"/><path class="e3jrpbb0k"/><path class="zfpylgbcs"/></g>`,
		"fallback": "biskit:movie-remove",
	});
}

export default Component;
