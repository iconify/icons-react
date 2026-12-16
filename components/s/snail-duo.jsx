import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jn61y7-vf.css';
import '../../css/q/qoqx_nbsv.css';
import '../../css/j/jnzj8wphj.css';
import '../../css/r/rv4mr9bjn.css';
import '../../css/a/avu1xsbjv.css';
import '../../css/v/v7p0ebbqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jn61y7-vf"/><path class="qoqx_nbsv"/><path class="jnzj8wphj wm-a"/><path class="rv4mr9bjn"/><path class="avu1xsbjv"/><path class="v7p0ebbqv wm-a"/></g>`,
		"fallback": "withicons:snail-duo",
	});
}

export default Component;
