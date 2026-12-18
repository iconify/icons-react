import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vssq2fg7v.css';
import '../../css/x/xiuoxwufk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vssq2fg7v"/><line x1="12" x2="12" y1="16" y2="21.25"/><path class="xiuoxwufk"/></g>`,
		"fallback": "nodo:cotton-candy",
	});
}

export default Component;
