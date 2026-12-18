import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/st-cfobvf.css';
import '../../css/a/avq-0ggey.css';
import '../../css/u/ue8cpkihj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="st-cfobvf"/><circle class="avq-0ggey"/><path class="ue8cpkihj"/></g>`,
		"fallback": "nodo:duct-tape",
	});
}

export default Component;
