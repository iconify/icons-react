import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/d/d4i60ib_t.css';
import '../../css/k/kpg2eqbze.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="d4i60ib_t"/><path class="kpg2eqbze"/></g>`,
		"fallback": "kubai-line:boarding-pass",
	});
}

export default Component;
