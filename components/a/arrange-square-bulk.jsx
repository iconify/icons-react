import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/q/q0mdgrbeo.css';
import '../../css/j/jkcm6ztfe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="q0mdgrbeo"/><path class="jkcm6ztfe"/></g>`,
		"fallback": "fmicon:arrange-square-bulk",
	});
}

export default Component;
