import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/m48dmlbyk.css';
import '../../css/c/c_s_b_b4w.css';
import '../../css/w/wauecpb9m.css';
import '../../css/t/t-fphgwfo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="m48dmlbyk"/><path class="c_s_b_b4w"/><path class="wauecpb9m"/><path class="t-fphgwfo"/></g>`,
		"fallback": "fmicon:star-2-outline",
	});
}

export default Component;
