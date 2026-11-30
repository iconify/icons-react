import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vtzqq4btx.css';
import '../../css/o/oja7lrz1z.css';
import '../../css/c/cke6zmvst.css';
import '../../css/s/s0o9h4r5r.css';
import '../../css/h/hwn-fnbmx.css';
import '../../css/s/s3y_x4w_e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vtzqq4btx"/><path class="oja7lrz1z"/><path class="cke6zmvst"/><path class="s0o9h4r5r"/><path class="hwn-fnbmx"/><path class="s3y_x4w_e"/></g>`,
		"fallback": "kineticons:arrow-left-line-duotone",
	});
}

export default Component;
