import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/p/pqeawkb4w.css';
import '../../css/v/v-jx8vi_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path transform="matrix(.5 0 0 .5 6 6)" class="pqeawkb4w"/><path transform="matrix(.5 0 0 .5 6 6)" class="v-jx8vi_s"/></g>`,
		"fallback": "kubai-line:circle-pause",
	});
}

export default Component;
