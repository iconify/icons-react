import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y1eexrhsi.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r2mjprbqo.css';
import '../../css/a/aig9m9qwo.css';
import '../../css/u/ug7h--b1p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary y1eexrhsi"/><g class="dt0cm9dhy primary"><path class="r2mjprbqo"/><path class="aig9m9qwo"/><path class="ug7h--b1p"/></g>`,
		"fallback": "iconaut:ollama-duo",
	});
}

export default Component;
