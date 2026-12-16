import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/t6zzb_b-j.css';
import '../../css/p/p9exsybfb.css';
import '../../css/m/m3nhy7y0m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="t6zzb_b-j wm-shadow"/><path class="p9exsybfb wm-shadow"/><path class="m3nhy7y0m"/></g>`,
		"fallback": "withicons-brutal:playground",
	});
}

export default Component;
