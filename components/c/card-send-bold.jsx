import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/imrz7xbtd.css';
import '../../css/d/dkrlzubvx.css';
import '../../css/n/nvnbaebno.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="imrz7xbtd"/><path class="dkrlzubvx"/><path class="nvnbaebno"/></g>`,
		"fallback": "fmicon:card-send-bold",
	});
}

export default Component;
