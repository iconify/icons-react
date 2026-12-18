import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/o/o39jl_oae.css';
import '../../css/c/cz0-92qmh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="o39jl_oae"/><path class="cz0-92qmh"/></g>`,
		"fallback": "biskit:trend-up",
	});
}

export default Component;
