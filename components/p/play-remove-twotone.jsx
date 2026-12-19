import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzssnlc-y.css';
import '../../css/e/ee7k38byb.css';
import '../../css/u/uj--bbbgm.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/s/s-ggt_b2b.css';
import '../../css/v/vhzwt8l8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rzssnlc-y"/><path class="ee7k38byb"/><path class="uj--bbbgm"/><g class="fj-6xh4wb"><path class="s-ggt_b2b"/><path class="vhzwt8l8e"/></g></g>`,
		"fallback": "fmicon:play-remove-twotone",
	});
}

export default Component;
