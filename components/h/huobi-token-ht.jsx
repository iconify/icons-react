import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pfy4pka3z.css';
import '../../css/w/wgkkr2bif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pfy4pka3z"/><path class="wgkkr2bif"/></g>`,
		"fallback": "fmicon:huobi-token-ht",
	});
}

export default Component;
