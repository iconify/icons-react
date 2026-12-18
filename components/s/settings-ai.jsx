import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hgs2i_q6i.css';
import '../../css/e/ez83jgbnc.css';
import '../../css/r/rytnqh4-o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hgs2i_q6i"/><path class="ez83jgbnc"/><path class="rytnqh4-o"/></g>`,
		"fallback": "biskit:settings-ai",
	});
}

export default Component;
