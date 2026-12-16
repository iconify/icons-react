import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/a/aosxknbnb.css';
import '../../css/n/n8r5m9mrv.css';
import '../../css/z/zokycqbtb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="aosxknbnb wm-a"/><path class="n8r5m9mrv wm-k"/><path class="wm-a zokycqbtb"/></g>`,
		"fallback": "withicons:walkie-talkie-sketch",
	});
}

export default Component;
