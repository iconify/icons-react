import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/k/kcw7cj2qj.css';
import '../../css/q/qn61oc0af.css';
import '../../css/d/d562hm7bk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="kcw7cj2qj"/><path class="qn61oc0af"/><path class="d562hm7bk"/></g>`,
		"fallback": "matita:rainbow",
	});
}

export default Component;
