import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/f/f0j8w6bid.css';
import '../../css/n/nyirrqbpz.css';
import '../../css/h/h92zogb-d.css';
import '../../css/m/m3bw9tbaa.css';
import '../../css/o/oqj7czs9o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="f0j8w6bid wm-k"/><path class="nyirrqbpz wm-a"/><path class="h92zogb-d wm-shadow"/><path class="m3bw9tbaa wm-k"/><path class="oqj7czs9o wm-a"/></g>`,
		"fallback": "withicons:french-fries-engrave",
	});
}

export default Component;
