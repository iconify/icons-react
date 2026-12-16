import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/v/v5fz6ctfc.css';
import '../../css/x/xjpxrub0i.css';
import '../../css/m/mg6193drg.css';
import '../../css/l/lfea_obft.css';
import '../../css/u/u712--bhn.css';
import '../../css/w/wcr3iib0u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="v5fz6ctfc wm-shadow"/><path class="xjpxrub0i"/><path class="mg6193drg"/><path class="lfea_obft"/><path class="u712--bhn"/><path class="wcr3iib0u"/></g>`,
		"fallback": "withicons-retro:message-circle-warning",
	});
}

export default Component;
