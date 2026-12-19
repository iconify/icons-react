import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/aciymbc4v.css';
import '../../css/p/pblwszb4u.css';
import '../../css/q/q-l93-bwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="aciymbc4v"/><path class="pblwszb4u"/><path class="q-l93-bwv"/></g>`,
		"fallback": "fmicon:call-slash-bold",
	});
}

export default Component;
