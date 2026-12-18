import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nky4ubb7e.css';
import '../../css/q/qhks4cbrx.css';
import '../../css/v/v0yfvubhr.css';
import '../../css/w/w-p6q__sa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nky4ubb7e"/><path class="qhks4cbrx"/><circle class="v0yfvubhr"/><path class="w-p6q__sa"/></g>`,
		"fallback": "nodo:cast-connected",
	});
}

export default Component;
