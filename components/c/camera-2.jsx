import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4qnnrb5s.css';
import '../../css/w/w9-y7wb_f.css';
import '../../css/t/ts333bcry.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="u4qnnrb5s"/><path class="w9-y7wb_f"/><path class="ts333bcry"/></g>`,
		"fallback": "biskit:camera-2",
	});
}

export default Component;
