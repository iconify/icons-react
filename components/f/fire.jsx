import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rkt8hub8g.css';
import '../../css/b/be0d853hq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rkt8hub8g"/><path class="be0d853hq"/></g>`,
		"fallback": "biskit:fire",
	});
}

export default Component;
