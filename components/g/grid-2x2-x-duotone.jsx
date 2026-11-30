import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qmxzxmb5e.css';
import '../../css/h/h0rbfxbti.css';
import '../../css/b/blb04z4oc.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/d/dm9erwber.css';
import '../../css/f/f1gkwmk7u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qmxzxmb5e"/><path class="h0rbfxbti"/><path class="blb04z4oc"/><path class="l1f8f8wpk"/><path class="dm9erwber"/><path class="f1gkwmk7u"/></g>`,
		"fallback": "kineticons:grid-2x2-x-duotone",
	});
}

export default Component;
