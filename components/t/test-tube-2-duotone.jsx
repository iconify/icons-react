import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j2e0cendo.css';
import '../../css/h/hunqt3bzn.css';
import '../../css/i/i4lt7z0ex.css';
import '../../css/q/q1n_r8rhg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="j2e0cendo"/><path class="hunqt3bzn"/><path class="i4lt7z0ex"/><path class="q1n_r8rhg"/></g>`,
		"fallback": "kineticons:test-tube-2-duotone",
	});
}

export default Component;
