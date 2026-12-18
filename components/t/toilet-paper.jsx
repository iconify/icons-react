import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e3ccl6i5r.css';
import '../../css/b/b0uqgzb4k.css';
import '../../css/b/bxx7zcbyx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e3ccl6i5r"/><circle class="b0uqgzb4k"/><circle class="bxx7zcbyx"/></g>`,
		"fallback": "nodo:toilet-paper",
	});
}

export default Component;
