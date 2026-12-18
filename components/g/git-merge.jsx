import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/g_n4-zbul.css';
import '../../css/j/j1qhw3jqq.css';
import '../../css/e/e0l6byw7n.css';
import '../../css/p/p9zo7qrsa.css';
import '../../css/g/gx64qubhr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="g_n4-zbul"/><path class="j1qhw3jqq"/><path class="e0l6byw7n"/><path class="p9zo7qrsa"/><path class="gx64qubhr"/></g>`,
		"fallback": "biskit:git-merge",
	});
}

export default Component;
