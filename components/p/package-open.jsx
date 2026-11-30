import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g8np40cdm.css';
import '../../css/p/pwu3ikbcy.css';
import '../../css/g/g6i-kkbvy.css';
import '../../css/l/lowaa29tb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g8np40cdm"/><path class="pwu3ikbcy"/><path class="g6i-kkbvy"/><path class="lowaa29tb"/></g>`,
		"fallback": "kineticons:package-open",
	});
}

export default Component;
