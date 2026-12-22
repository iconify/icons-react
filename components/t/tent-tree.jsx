import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/i/is072lbzg.css';
import '../../css/l/l7oi3fsij.css';
import '../../css/k/kd7fjcc2i.css';
import '../../css/a/af48ployn.css';
import '../../css/i/i3guvob3z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="is072lbzg"/><path class="l7oi3fsij"/><path class="kd7fjcc2i"/><path class="af48ployn"/><path class="i3guvob3z"/></g>`,
		"fallback": "matita:tent-tree",
	});
}

export default Component;
