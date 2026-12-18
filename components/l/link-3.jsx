import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0cobrb6r.css';
import '../../css/h/hbo4zbb_m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="i0cobrb6r"/><path class="hbo4zbb_m"/></g>`,
		"fallback": "biskit:link-3",
	});
}

export default Component;
