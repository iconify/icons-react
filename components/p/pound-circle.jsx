import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/o/oiwns_3xy.css';
import '../../css/r/r0wmyrwqd.css';
import '../../css/a/aq20i6bbs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="oiwns_3xy"/><path class="r0wmyrwqd"/><path class="aq20i6bbs"/></g>`,
		"fallback": "biskit:pound-circle",
	});
}

export default Component;
