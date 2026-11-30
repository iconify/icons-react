import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/l/ln2_v4brh.css';
import '../../css/w/wc2b0ie-n.css';
import '../../css/c/c3bbdnb1m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="ln2_v4brh"/><path class="wc2b0ie-n"/><path class="c3bbdnb1m"/></g>`,
		"fallback": "kineticons:square-arrow-up-left-enter-duotone",
	});
}

export default Component;
