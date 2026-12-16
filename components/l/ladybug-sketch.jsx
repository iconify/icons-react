import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jdsuk_j5t.css';
import '../../css/y/y8kvqfb9b.css';
import '../../css/j/jsje_sbux.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="jdsuk_j5t wm-a"/><path class="wm-k y8kvqfb9b"/><path class="jsje_sbux wm-a"/></g>`,
		"fallback": "withicons:ladybug-sketch",
	});
}

export default Component;
