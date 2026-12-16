import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/d/duye1mb5h.css';
import '../../css/u/um2j3r4gv.css';
import '../../css/r/rrnldlbmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="duye1mb5h"/><path class="um2j3r4gv wm-k"/><path class="rrnldlbmn wm-a"/></g>`,
		"fallback": "withicons:egg-fried-sketch",
	});
}

export default Component;
