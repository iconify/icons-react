import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/o/otjkk3bkk.css';
import '../../css/u/uyyj_dkkx.css';
import '../../css/e/e3vjsfp6p.css';
import '../../css/b/brx0u2igs.css';
import '../../css/r/r-5ep7bmy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="otjkk3bkk wm-k"/><path class="uyyj_dkkx wm-k"/><path class="e3vjsfp6p wm-k"/><path class="brx0u2igs wm-a"/><path class="r-5ep7bmy wm-a"/></g>`,
		"fallback": "withicons:lasso-sketch",
	});
}

export default Component;
