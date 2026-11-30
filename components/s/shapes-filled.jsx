import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/d4xlxnb2u.css';
import '../../css/d/dy58obbqm.css';
import '../../css/e/eboxvp-1x.css';
import '../../css/p/p3-ghccff.css';
import '../../css/i/itmwetbos.css';
import '../../css/l/l8kp8o57j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="d4xlxnb2u"/><path class="dy58obbqm"/><path class="eboxvp-1x"/><path class="p3-ghccff"/><path class="itmwetbos"/><path class="l8kp8o57j"/></g>`,
		"fallback": "kineticons:shapes-filled",
	});
}

export default Component;
