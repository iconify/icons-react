import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bq-bddbwy.css';
import '../../css/n/nqzb50hpb.css';
import '../../css/s/s4hojx1vy.css';
import '../../css/i/ivz3btbog.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="bq-bddbwy wm-k"/><path class="nqzb50hpb wm-shadow"/><path class="s4hojx1vy wm-k"/><path class="ivz3btbog wm-a"/></g>`,
		"fallback": "withicons:egg-fried-engrave",
	});
}

export default Component;
