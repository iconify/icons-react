import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/x/xkkpyjmjr.css';
import '../../css/m/mo_iepbwr.css';
import '../../css/h/hs0gu845f.css';
import '../../css/m/mxszlqjai.css';
import '../../css/o/o64ibpbki.css';
import '../../css/l/l3edgtk1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="wm-deco xkkpyjmjr"/><path class="mo_iepbwr wm-deco"/><path class="hs0gu845f wm-deco"/><path class="mxszlqjai wm-k"/><path class="o64ibpbki wm-a"/><path class="l3edgtk1o wm-k"/></g>`,
		"fallback": "withicons:rugby-blueprint",
	});
}

export default Component;
