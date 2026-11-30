import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wrfmqz56b.css';
import '../../css/o/olnsvobwf.css';
import '../../css/d/dooqx60fq.css';
import '../../css/y/ybgntz_nh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wrfmqz56b"/><path class="olnsvobwf"/><path class="dooqx60fq"/><path class="ybgntz_nh"/></g>`,
		"fallback": "kineticons:folder-pen-filled",
	});
}

export default Component;
