import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfy1woopk.css';
import '../../css/y/yeomeybhi.css';
import '../../css/n/nz1-9nbfa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xfy1woopk"/><circle class="yeomeybhi"/><path class="nz1-9nbfa"/><line x1="16.5" x2="16.5" y1="3.25" y2="13.25"/></g>`,
		"fallback": "nodo:hair-dryer",
	});
}

export default Component;
