import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg8pz4bhc.css';
import '../../css/d/d79a7rn_w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gg8pz4bhc"/><path class="d79a7rn_w"/></g>`,
		"fallback": "biskit:arrow-right-long",
	});
}

export default Component;
