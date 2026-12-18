import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/ne5d8fbkw.css';
import '../../css/o/ow8meibsb.css';
import '../../css/g/gza4v3bqf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ne5d8fbkw"/><path class="ow8meibsb"/><path class="gza4v3bqf"/><line x1="13.63" x2="16.75" y1="8.44" y2="3"/></g>`,
		"fallback": "nodo:spaghetti",
	});
}

export default Component;
