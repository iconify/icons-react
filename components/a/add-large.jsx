import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d79a7rn_w.css';
import '../../css/h/hjnbe2b-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="d79a7rn_w"/><path class="hjnbe2b-e"/></g>`,
		"fallback": "biskit:add-large",
	});
}

export default Component;
