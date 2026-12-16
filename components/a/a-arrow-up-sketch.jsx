import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/z/zebz34q4w.css';
import '../../css/h/hbsntoz5a.css';
import '../../css/d/dgje39wvr.css';
import '../../css/g/g9nk91b7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="wm-k zebz34q4w"/><path class="hbsntoz5a wm-a"/><path class="dgje39wvr wm-k"/><path class="g9nk91b7o wm-a"/></g>`,
		"fallback": "withicons:a-arrow-up-sketch",
	});
}

export default Component;
