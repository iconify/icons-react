import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t_skff4ba.css';
import '../../css/b/bugmheb3w.css';
import '../../css/y/y_j83fbyu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t_skff4ba"/><path class="bugmheb3w"/><path class="y_j83fbyu"/></g>`,
		"fallback": "fmicon:paintbucket-broken",
	});
}

export default Component;
