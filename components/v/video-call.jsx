import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bo194_vmi.css';
import '../../css/q/qn5pn9o9t.css';
import '../../css/p/pxjisubfp.css';
import '../../css/b/bnrcx6buv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="bo194_vmi"/><path class="qn5pn9o9t"/><circle class="pxjisubfp"/><path class="bnrcx6buv"/></g>`,
		"fallback": "nodo:video-call",
	});
}

export default Component;
