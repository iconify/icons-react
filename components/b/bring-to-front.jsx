import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/hs8escbzx.css';
import '../../css/e/e3g60ibwq.css';
import '../../css/z/z5drm6bpt.css';
import '../../css/o/oic7gacgk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="hs8escbzx"/><path class="e3g60ibwq"/><rect class="z5drm6bpt"/><line x1="16.5" x2="16.5" y1="9.75" y2="5.25"/><path class="oic7gacgk"/></g>`,
		"fallback": "nodo:bring-to-front",
	});
}

export default Component;
