import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o6z6ldp2a.css';
import '../../css/o/owzi13o1f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o6z6ldp2a"/><path class="owzi13o1f"/></g>`,
		"fallback": "fmicon:moneys-bold",
	});
}

export default Component;
