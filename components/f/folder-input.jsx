import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/g_hbbo-vr.css';
import '../../css/r/rbhs60s9o.css';
import '../../css/p/pw9p6d2nh.css';
import '../../css/v/v3rc8pbdh.css';
import '../../css/m/mkms-0bar.css';
import '../../css/u/uxx_j0rlp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="g_hbbo-vr wm-k"/><path class="rbhs60s9o wm-k"/><path class="pw9p6d2nh wm-k"/><path class="v3rc8pbdh wm-k"/><path class="mkms-0bar wm-shine"/><path class="uxx_j0rlp wm-a"/></g>`,
		"fallback": "withicons-anime:folder-input",
	});
}

export default Component;
