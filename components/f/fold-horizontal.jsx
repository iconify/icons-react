import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e7pgrp-wx.css';
import '../../css/a/a5tok70xs.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/o/o1a_9emmk.css';
import '../../css/i/ivv_5yb9r.css';
import '../../css/i/i_5ai5b-y.css';
import '../../css/a/a3cy5d2vd.css';
import '../../css/g/g3uzzqird.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="e7pgrp-wx"/><path class="a5tok70xs"/><path class="xhoh5ub6f"/><path class="o1a_9emmk"/><path class="ivv_5yb9r"/><path class="i_5ai5b-y"/><path class="a3cy5d2vd"/><path class="g3uzzqird"/></g>`,
		"fallback": "kineticons:fold-horizontal",
	});
}

export default Component;
