import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pomwwtn_m.css';
import '../../css/o/o5_foc7yw.css';
import '../../css/e/eoxq9_bjx.css';
import '../../css/n/nu1z-eq0f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pomwwtn_m"/><path class="o5_foc7yw"/><path class="eoxq9_bjx"/><path class="nu1z-eq0f"/></g>`,
		"fallback": "kubai-line:memory-stick",
	});
}

export default Component;
