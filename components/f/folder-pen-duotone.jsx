import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jb0j14bqb.css';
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
		"content": `<g class="dt0cm9dhy"><path class="jb0j14bqb"/><path class="dooqx60fq"/><path class="ybgntz_nh"/><path class="dooqx60fq"/></g>`,
		"fallback": "kineticons:folder-pen-duotone",
	});
}

export default Component;
