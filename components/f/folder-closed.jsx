import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jpk-psbei.css';
import '../../css/l/l5op-walt.css';
import '../../css/s/sjy0o4opn.css';
import '../../css/v/vwskmlb7z.css';
import '../../css/h/h5-fy4zaj.css';
import '../../css/x/xcjgwbcgt.css';
import '../../css/d/djfrwhblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jpk-psbei wm-k"/><path class="l5op-walt wm-deco"/><path class="sjy0o4opn wm-k"/><path class="vwskmlb7z wm-shadow"/><path class="h5-fy4zaj wm-shine"/><path class="wm-shine xcjgwbcgt"/><path class="djfrwhblq wm-shine"/></g>`,
		"fallback": "withicons-valentine:folder-closed",
	});
}

export default Component;
