import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p-qrwnbnd.css';
import '../../css/v/v-zs6ki2v.css';
import '../../css/j/jcbt3c1kb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="p-qrwnbnd"/><path class="v-zs6ki2v"/><path class="jcbt3c1kb"/></g>`,
		"fallback": "fmicon:musicnote-outline",
	});
}

export default Component;
