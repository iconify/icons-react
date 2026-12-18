import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/j/jlb67d2ix.css';
import '../../css/i/i5v78bbas.css';
import '../../css/h/hoshcy_3r.css';
import '../../css/g/ghdwo-srg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="jlb67d2ix"/><path class="i5v78bbas"/><path class="hoshcy_3r"/><path class="ghdwo-srg"/></g>`,
		"fallback": "biskit:sort-alphabetically",
	});
}

export default Component;
