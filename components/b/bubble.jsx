import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/cmwtnccrj.css';
import '../../css/i/ipdd0ybmi.css';
import '../../css/c/cyjaq5b3m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="cmwtnccrj"/><path class="ipdd0ybmi"/><path class="cyjaq5b3m"/></g>`,
		"fallback": "biskit:bubble",
	});
}

export default Component;
