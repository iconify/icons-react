import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d92w-ibdj.css';
import '../../css/a/ah0nmab7m.css';
import '../../css/q/qdgl8ab8b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="d92w-ibdj"/><path class="ah0nmab7m"/><path class="qdgl8ab8b"/></g>`,
		"fallback": "fmicon:bootstrap-bold",
	});
}

export default Component;
