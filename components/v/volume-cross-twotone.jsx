import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/f/fxr1y8xbn.css';
import '../../css/g/gklhx3bqs.css';
import '../../css/q/qwxet2bkz.css';
import '../../css/d/dpgj1bb7k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="fxr1y8xbn"/><g class="gklhx3bqs"><path class="qwxet2bkz"/><path class="dpgj1bb7k"/></g></g>`,
		"fallback": "fmicon:volume-cross-twotone",
	});
}

export default Component;
