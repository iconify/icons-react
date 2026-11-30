import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r8-8iwbpb.css';
import '../../css/i/i00g8rb4h.css';
import '../../css/q/q-6axibvk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="r8-8iwbpb"/><path class="r8-8iwbpb"/><path class="i00g8rb4h"/><path class="q-6axibvk"/></g>`,
		"fallback": "kineticons:key-square-duotone",
	});
}

export default Component;
