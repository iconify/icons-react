import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/y25f-ac7y.css';
import '../../css/b/b1qc8upqb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="y25f-ac7y"/><path class="b1qc8upqb"/></g>`,
		"fallback": "biskit:parentheses",
	});
}

export default Component;
