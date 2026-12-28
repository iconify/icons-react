import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/bcd5236jl.css';
import '../../css/a/awmrfnb1w.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="bcd5236jl"/><path class="awmrfnb1w"/>`,
		"fallback": "flag:vn-4x3",
	});
}

export default Component;
