import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i8uhqrbsm.css';
import '../../css/g/ggvefzh4f.css';
import '../../css/e/e2ljskbcq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i8uhqrbsm"/><path class="ggvefzh4f"/><path class="e2ljskbcq"/></g>`,
		"fallback": "biskit:arrow-down-right-circle",
	});
}

export default Component;
