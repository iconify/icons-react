import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv9qcacyl.css';
import '../../css/l/lppcq15os.css';
import '../../css/p/pxs4cphfa.css';
import '../../css/s/s5co7sbnl.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nv9qcacyl"><path class="lppcq15os"/><path class="pxs4cphfa"/><path class="s5co7sbnl"/></g>`,
		"fallback": "flag:cr-4x3",
	});
}

export default Component;
