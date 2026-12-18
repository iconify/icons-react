import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5_y9wd4h.css';
import '../../css/s/sfpnb4y8e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y5_y9wd4h"/><path class="sfpnb4y8e"/></g>`,
		"fallback": "biskit:table-cells-split",
	});
}

export default Component;
