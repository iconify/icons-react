import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r4kxpyg2m.css';
import '../../css/p/prenw4bid.css';
import '../../css/v/vdgrf1b3w.css';
import '../../css/r/r-su4acod.css';
import '../../css/o/ogrr8zblo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r4kxpyg2m"/><path class="prenw4bid wm-k"/><path class="vdgrf1b3w wm-a"/><path class="r-su4acod wm-k"/><path class="ogrr8zblo wm-a"/></g>`,
		"fallback": "withicons:message-square-quote-sketch",
	});
}

export default Component;
