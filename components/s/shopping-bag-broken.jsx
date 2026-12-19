import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ejx5ohb0q.css';
import '../../css/d/dajofjblj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ejx5ohb0q"/><path class="dajofjblj"/></g>`,
		"fallback": "fmicon:shopping-bag-broken",
	});
}

export default Component;
