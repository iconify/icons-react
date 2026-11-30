import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bqz12r6th.css';
import '../../css/r/r18c5jbol.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/m/mh3u9wb7n.css';
import '../../css/h/hm0k6vjes.css';
import '../../css/d/dgliajbvs.css';
import '../../css/d/dlpmkxb-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="bqz12r6th"/><path class="r18c5jbol"/><path class="xhoh5ub6f"/><path class="mh3u9wb7n"/><path class="hm0k6vjes"/><path class="dgliajbvs"/><path class="dlpmkxb-e"/></g>`,
		"fallback": "kineticons:thermometer-hot-filled",
	});
}

export default Component;
