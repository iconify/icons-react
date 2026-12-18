import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/olslx7bzy.css';
import '../../css/m/mzcrdq5lp.css';
import '../../css/k/ke_5obtnu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="olslx7bzy"/><path class="mzcrdq5lp"/><path class="ke_5obtnu"/></g>`,
		"fallback": "biskit:thumbs-up-badge",
	});
}

export default Component;
