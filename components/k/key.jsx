import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/f/fawk0-o8h.css';
import '../../css/d/dypk_21qo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="fawk0-o8h"/><path class="dypk_21qo"/></g>`,
		"fallback": "biskit:key",
	});
}

export default Component;
