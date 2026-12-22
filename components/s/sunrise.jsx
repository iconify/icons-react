import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vup74cb7b.css';
import '../../css/c/cmzzlqb5n.css';
import '../../css/a/andawlfiy.css';
import '../../css/n/n8wvowbcm.css';
import '../../css/r/rzsumhdrd.css';
import '../../css/f/fi4ad--fe.css';
import '../../css/m/mzi6mqbrv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vup74cb7b"/><path class="cmzzlqb5n"/><path class="andawlfiy"/><path class="n8wvowbcm"/><path class="rzsumhdrd"/><path class="fi4ad--fe"/><path class="mzi6mqbrv"/></g>`,
		"fallback": "matita:sunrise",
	});
}

export default Component;
