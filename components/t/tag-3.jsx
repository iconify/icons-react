import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/x/xcfpvdbzd.css';
import '../../css/h/heu3j9b6l.css';
import '../../css/o/oqxnl1oav.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="xcfpvdbzd"/><path class="heu3j9b6l"/><path class="oqxnl1oav"/></g>`,
		"fallback": "biskit:tag-3",
	});
}

export default Component;
