import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-fjgeqmm.css';
import '../../css/l/lzzfl-jsw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-fjgeqmm"/><path class="lzzfl-jsw"/></g>`,
		"fallback": "biskit:dna",
	});
}

export default Component;
