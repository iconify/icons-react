import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/re3mdbcos.css';
import '../../css/k/kdjl0lb1a.css';
import '../../css/k/kv2jg1b-x.css';
import '../../css/d/dmvmznihm.css';
import '../../css/k/k7vbfrton.css';
import '../../css/d/d3zpuhqdm.css';
import '../../css/e/el3c7j7yn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="re3mdbcos wm-k"/><path class="kdjl0lb1a wm-deco"/><path class="kv2jg1b-x wm-k"/><path class="dmvmznihm wm-k"/><path class="k7vbfrton wm-shadow"/><path class="d3zpuhqdm wm-shine"/><path class="el3c7j7yn wm-shine"/></g>`,
		"fallback": "withicons-valentine:snowboard",
	});
}

export default Component;
