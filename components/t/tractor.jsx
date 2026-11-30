import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fgx38tbet.css';
import '../../css/j/jkhw1b3ti.css';
import '../../css/s/syp6w4bml.css';
import '../../css/s/s-c7chqix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fgx38tbet"/><path class="jkhw1b3ti"/><path class="syp6w4bml"/><path class="s-c7chqix"/></g>`,
		"fallback": "kubai-line:tractor",
	});
}

export default Component;
