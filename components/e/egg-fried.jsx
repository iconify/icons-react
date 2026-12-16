import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/s/sy0xqyb4q.css';
import '../../css/b/b3_bny_fv.css';
import '../../css/q/qaxmf21no.css';
import '../../css/h/hfzpdnn4m.css';
import '../../css/t/tzp9s7gjk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="sy0xqyb4q wm-shadow"/><path class="b3_bny_fv wm-shadow"/><path class="qaxmf21no"/><path class="hfzpdnn4m"/><path class="tzp9s7gjk"/></g>`,
		"fallback": "withicons-brutal:egg-fried",
	});
}

export default Component;
