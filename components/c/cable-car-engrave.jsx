import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/u/uw6j9qe0a.css';
import '../../css/b/bhlip6blp.css';
import '../../css/u/um2odhynx.css';
import '../../css/n/nygigbe_u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="uw6j9qe0a"/><path class="bhlip6blp wm-shadow"/><path class="um2odhynx"/><path class="nygigbe_u"/></g>`,
		"fallback": "withicons:cable-car-engrave",
	});
}

export default Component;
