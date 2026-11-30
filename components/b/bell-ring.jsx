import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pfwj268tj.css';
import '../../css/x/x1cb4sb8r.css';
import '../../css/z/z7f10hs4z.css';
import '../../css/x/xfax77b6d.css';
import '../../css/w/wj6db0mwn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pfwj268tj"/><path class="x1cb4sb8r"/><path class="z7f10hs4z"/><path class="xfax77b6d"/><path class="wj6db0mwn"/></g>`,
		"fallback": "kubai-line:bell-ring",
	});
}

export default Component;
