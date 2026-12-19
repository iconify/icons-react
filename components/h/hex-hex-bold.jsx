import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d850n818n.css';
import '../../css/w/wx0k34f-c.css';
import '../../css/g/gedllwbxh.css';
import '../../css/f/f487zeb7o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d850n818n"/><path class="wx0k34f-c"/><path class="gedllwbxh"/><path class="f487zeb7o"/></g>`,
		"fallback": "fmicon:hex-hex-bold",
	});
}

export default Component;
