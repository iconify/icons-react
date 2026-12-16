import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/v/v6aqjz-mb.css';
import '../../css/x/xxlqzdn4y.css';
import '../../css/u/uwyvzjbwq.css';
import '../../css/x/xxsi8jbmv.css';
import '../../css/e/e2pkiobrg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="v6aqjz-mb wm-shadow"/><path class="wm-shadow xxlqzdn4y"/><path class="uwyvzjbwq"/><path class="xxsi8jbmv"/><path class="e2pkiobrg"/></g>`,
		"fallback": "withicons-brutal:music-2",
	});
}

export default Component;
