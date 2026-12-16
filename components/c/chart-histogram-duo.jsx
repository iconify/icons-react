import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ab7jxqxxs.css';
import '../../css/c/cw36_6mco.css';
import '../../css/s/st1o7jbzr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ab7jxqxxs"/><path class="cw36_6mco wm-a"/><path class="st1o7jbzr"/></g>`,
		"fallback": "withicons:chart-histogram-duo",
	});
}

export default Component;
