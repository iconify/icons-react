import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sb9wfib-i.css';
import '../../css/g/gocpwuibs.css';
import '../../css/a/aqufngb-w.css';
import '../../css/f/flvjb4byi.css';
import '../../css/c/ce4_fwbku.css';
import '../../css/e/epzw6wx-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="sb9wfib-i"/><path class="gocpwuibs wm-a"/><path class="aqufngb-w wm-s"/><path class="flvjb4byi wm-a"/><path class="ce4_fwbku"/><path class="epzw6wx-e wm-a"/></g>`,
		"fallback": "withicons:printer-check-duo",
	});
}

export default Component;
