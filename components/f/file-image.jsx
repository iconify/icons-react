import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/a/aw512ebof.css';
import '../../css/h/hz6apjbmo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="aw512ebof"/><path class="hz6apjbmo"/></g>`,
		"fallback": "kubai-line:file-image",
	});
}

export default Component;
