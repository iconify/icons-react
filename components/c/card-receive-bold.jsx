import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g7z6u0b4s.css';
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
		"content": `<g class="cuyn6tgcc"><path class="g7z6u0b4s"/><path class="dkrlzubvx"/><path class="nvnbaebno"/></g>`,
		"fallback": "fmicon:card-receive-bold",
	});
}

export default Component;
