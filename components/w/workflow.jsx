import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/zw4l3771n.css';
import '../../css/w/wn7faachw.css';
import '../../css/q/qwh7k8bbv.css';
import '../../css/h/h5tx_kbvj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="zw4l3771n"/><path class="wn7faachw"/><path class="qwh7k8bbv"/><path class="h5tx_kbvj"/></g>`,
		"fallback": "matita:workflow",
	});
}

export default Component;
