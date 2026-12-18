import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/o/o2u0d8bfh.css';
import '../../css/t/txkpyabat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="o2u0d8bfh"/><circle class="txkpyabat"/></g>`,
		"fallback": "nodo:file-tag",
	});
}

export default Component;
