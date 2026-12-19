import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qbk_57buw.css';
import '../../css/u/uj0utu2xa.css';
import '../../css/f/fcmbosbiw.css';
import '../../css/j/ja74rbb2u.css';
import '../../css/y/yvptbymow.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qbk_57buw"/><path class="uj0utu2xa"/></g><path class="fcmbosbiw"/><path class="ja74rbb2u"/><path class="yvptbymow"/></g>`,
		"fallback": "fmicon:security-safe-duotone",
	});
}

export default Component;
