import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/rp25bzb8f.css';
import '../../css/v/vs02zvwjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="rp25bzb8f"/><path class="vs02zvwjq"/></g>`,
		"fallback": "nodo:smoke",
	});
}

export default Component;
