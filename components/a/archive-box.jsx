import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/e/es9yy7b6f.css';
import '../../css/j/jumr-bs9t.css';
import '../../css/y/y8biyd8nd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="es9yy7b6f"/><path class="jumr-bs9t"/><path class="y8biyd8nd"/></g>`,
		"fallback": "biskit:archive-box",
	});
}

export default Component;
