import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/tjatukbei.css';
import '../../css/c/c778_v07t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="tjatukbei"/><path class="c778_v07t"/></g>`,
		"fallback": "biskit:arrow-down-right",
	});
}

export default Component;
