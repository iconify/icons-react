import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/z0s7sac7a.css';
import '../../css/o/or_c0nbgk.css';
import '../../css/f/fsyc94bfl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="z0s7sac7a"/><path class="or_c0nbgk"/><path class="fsyc94bfl"/></g>`,
		"fallback": "fmicon:trontron-trx-broken",
	});
}

export default Component;
