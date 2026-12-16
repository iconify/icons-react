import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/s60haswrd.css';
import '../../css/b/barcn-1xr.css';
import '../../css/q/q3lu8l38q.css';
import '../../css/k/kn6hg5b1w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="s60haswrd"/><path class="barcn-1xr wm-a"/><path class="q3lu8l38q wm-k"/><path class="kn6hg5b1w wm-a"/></g>`,
		"fallback": "withicons:wallet-minimal-sketch",
	});
}

export default Component;
