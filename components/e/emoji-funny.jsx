import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdzvisbjl.css';
import '../../css/p/p7u4lfbdg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fdzvisbjl"/><path class="p7u4lfbdg"/></g>`,
		"fallback": "biskit:emoji-funny",
	});
}

export default Component;
