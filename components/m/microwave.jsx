import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/c/c7lz8l7bm.css';
import '../../css/z/zwunpibxg.css';
import '../../css/a/aczb_7zgg.css';
import '../../css/r/rqxks7bqb.css';
import '../../css/w/wuk_vkb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="c7lz8l7bm wm-shadow"/><path class="wm-shadow zwunpibxg"/><path class="aczb_7zgg"/><path class="rqxks7bqb"/><path class="wuk_vkb2g"/></g>`,
		"fallback": "withicons-brutal:microwave",
	});
}

export default Component;
