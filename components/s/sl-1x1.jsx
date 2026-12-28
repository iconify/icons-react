import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rjysyhbru.css';
import '../../css/n/ndyez317g.css';
import '../../css/b/btujg6v-m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="rjysyhbru"/><path class="ndyez317g"/><path class="btujg6v-m"/></g>`,
		"fallback": "flag:sl-1x1",
	});
}

export default Component;
