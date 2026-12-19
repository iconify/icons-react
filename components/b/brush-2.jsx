import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh-wwr87x.css';
import '../../css/k/kg6b9xb0e.css';
import '../../css/y/y10j6hbth.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="dh-wwr87x"/><path class="kg6b9xb0e"/><path class="y10j6hbth"/></g>`,
		"fallback": "fmicon:brush-2",
	});
}

export default Component;
