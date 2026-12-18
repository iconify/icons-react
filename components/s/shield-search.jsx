import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pvaxdsbjv.css';
import '../../css/c/cwja6xb3w.css';
import '../../css/e/e5n8wvbzj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="pvaxdsbjv"/><path class="cwja6xb3w"/><path class="e5n8wvbzj"/></g>`,
		"fallback": "biskit:shield-search",
	});
}

export default Component;
