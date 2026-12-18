import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e2j2q8bkg.css';
import '../../css/b/bbog-7b5h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e2j2q8bkg"/><path class="bbog-7b5h"/></g>`,
		"fallback": "nodo:sim-card-alert",
	});
}

export default Component;
