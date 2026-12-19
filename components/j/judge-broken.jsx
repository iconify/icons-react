import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/t/tzzbu-bhf.css';
import '../../css/z/z5kbfsbsk.css';
import '../../css/g/gljj6gbpf.css';
import '../../css/x/x1jfh9bgw.css';
import '../../css/n/nrw_fwbpr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="tzzbu-bhf"/><path class="z5kbfsbsk"/><path class="gljj6gbpf"/><path class="x1jfh9bgw"/><path class="nrw_fwbpr"/></g>`,
		"fallback": "fmicon:judge-broken",
	});
}

export default Component;
