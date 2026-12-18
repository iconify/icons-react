import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rsrhfac5n.css';
import '../../css/d/d_jlb8sru.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="rsrhfac5n"/><path class="d_jlb8sru"/></g>`,
		"fallback": "biskit:star-off",
	});
}

export default Component;
