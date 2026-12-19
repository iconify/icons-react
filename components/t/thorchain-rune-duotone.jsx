import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w645kf2ef.css';
import '../../css/h/h80cdyihp.css';
import '../../css/r/r8hbznlll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w645kf2ef"/><path class="h80cdyihp"/></g><path class="r8hbznlll"/></g>`,
		"fallback": "fmicon:thorchain-rune-duotone",
	});
}

export default Component;
