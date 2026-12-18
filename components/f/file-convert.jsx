import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/d/d17wn-b0i.css';
import '../../css/n/neted8b1a.css';
import '../../css/l/lcq6zybhq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="d17wn-b0i"/><path class="neted8b1a"/><path class="lcq6zybhq"/></g>`,
		"fallback": "nodo:file-convert",
	});
}

export default Component;
