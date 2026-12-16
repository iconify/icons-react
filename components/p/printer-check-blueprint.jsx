import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/u/uvwyxkbmx.css';
import '../../css/z/zrhrlopnh.css';
import '../../css/o/o7-ag87sb.css';
import '../../css/c/ce4_fwbku.css';
import '../../css/s/svljxbu2k.css';
import '../../css/a/aqufngb-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="uvwyxkbmx wm-deco"/><path class="wm-deco zrhrlopnh"/><path class="o7-ag87sb wm-deco"/><path class="ce4_fwbku wm-k"/><path class="svljxbu2k wm-a"/><path class="aqufngb-w wm-s"/></g>`,
		"fallback": "withicons:printer-check-blueprint",
	});
}

export default Component;
