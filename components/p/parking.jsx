import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zi_l4bcvm.css';
import '../../css/b/br5nvgbcs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zi_l4bcvm"/><path class="br5nvgbcs"/></g>`,
		"fallback": "biskit:parking",
	});
}

export default Component;
