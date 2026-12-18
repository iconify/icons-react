import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/l/lpu8jcdcv.css';
import '../../css/p/pi67usekr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="lpu8jcdcv"/><path class="pi67usekr"/><line x1="3" x2="21" y1="3" y2="21"/></g>`,
		"fallback": "nodo:meat-off",
	});
}

export default Component;
