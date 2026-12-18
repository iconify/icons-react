import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/p/pvjlx3b5h.css';
import '../../css/k/k5z7ocyvc.css';
import '../../css/p/p4e3dzgkf.css';
import '../../css/s/s3u-dwbjv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="pvjlx3b5h"><path class="k5z7ocyvc"/><path clip-rule="evenodd" class="p4e3dzgkf"/></g><path class="s3u-dwbjv"/>`,
		"fallback": "pikaicons:notification-bell-off-duo-solid",
	});
}

export default Component;
