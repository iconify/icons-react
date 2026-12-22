import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/y/ya2dr_r3j.css';
import '../../css/h/hu-5kob6q.css';
import '../../css/g/g7vi_xbmu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="ya2dr_r3j"/><path class="hu-5kob6q"/><path class="g7vi_xbmu"/></g>`,
		"fallback": "matita:users-round",
	});
}

export default Component;
