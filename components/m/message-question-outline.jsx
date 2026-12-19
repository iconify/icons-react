import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z_yrahbfg.css';
import '../../css/i/ims3__bee.css';
import '../../css/r/rpryogb2j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="z_yrahbfg"/><path class="ims3__bee"/><path class="rpryogb2j"/></g>`,
		"fallback": "fmicon:message-question-outline",
	});
}

export default Component;
