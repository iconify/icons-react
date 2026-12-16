import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/b-fdzdbra.css';
import '../../css/g/g-lwokbtk.css';
import '../../css/r/rtt3o_b2q.css';
import '../../css/u/uekni5bsq.css';
import '../../css/r/rs2oifbza.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="b-fdzdbra wm-deco"/><path class="g-lwokbtk wm-deco"/><path class="rtt3o_b2q wm-deco"/><path class="uekni5bsq"/><path class="rs2oifbza"/></g>`,
		"fallback": "withicons:plumbob-blueprint",
	});
}

export default Component;
