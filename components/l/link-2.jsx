import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/c/cy2g59b2y.css';
import '../../css/l/lkeio49yv.css';
import '../../css/h/h8w7s986h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="cy2g59b2y"/><path class="lkeio49yv"/><path class="h8w7s986h"/></g>`,
		"fallback": "biskit:link-2",
	});
}

export default Component;
