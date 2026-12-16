import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/m/m7jy7tb8f.css';
import '../../css/m/mkf2gpnjt.css';
import '../../css/a/atcoibbag.css';
import '../../css/b/bec3gqvyk.css';
import '../../css/x/xwj6ntn0s.css';
import '../../css/f/fmmb9gawb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG0B0kLcEm" x1="9.99" x2="13.99" y1="1.51" y2="21.86" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="m7jy7tb8f wm-k"/><path class="mkf2gpnjt wm-deco"/><path class="atcoibbag wm-k"/><path fill="url(#SVG0B0kLcEm)" class="bec3gqvyk wm-k"/><path class="wm-shadow xwj6ntn0s"/><path class="fmmb9gawb wm-shine"/></g>`,
		"fallback": "withicons-valentine:rotate-3d",
	});
}

export default Component;
