import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n7nfatbqe.css';
import '../../css/y/y5x3pks_q.css';
import '../../css/s/swjxvxm1w.css';
import '../../css/t/tynl886rr.css';
import '../../css/h/h8mon6b_i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="n7nfatbqe"/><path class="y5x3pks_q"/><path class="swjxvxm1w"/><path class="tynl886rr"/><path class="h8mon6b_i"/><path class="n7nfatbqe"/></g>`,
		"fallback": "kineticons:engine-duotone",
	});
}

export default Component;
