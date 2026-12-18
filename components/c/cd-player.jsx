import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2kilfbcj.css';
import '../../css/t/tdky_qbva.css';
import '../../css/a/app-98a8t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="n2kilfbcj"/><circle class="tdky_qbva"/><path class="app-98a8t"/></g>`,
		"fallback": "nodo:cd-player",
	});
}

export default Component;
