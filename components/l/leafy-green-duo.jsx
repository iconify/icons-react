import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gx9jmx9cc.css';
import '../../css/y/y4dgmfjgm.css';
import '../../css/e/e-qu1kb5a.css';
import '../../css/v/vmpp_jueu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="gx9jmx9cc"/><path class="wm-a y4dgmfjgm"/><path class="e-qu1kb5a"/><path class="vmpp_jueu wm-a"/></g>`,
		"fallback": "withicons:leafy-green-duo",
	});
}

export default Component;
