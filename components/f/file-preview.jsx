import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/q/qmqt0qbwe.css';
import '../../css/e/ekpdw-ouy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="r-rt0smax"/><path class="qmqt0qbwe"/><circle class="ekpdw-ouy"/></g>`,
		"fallback": "nodo:file-preview",
	});
}

export default Component;
