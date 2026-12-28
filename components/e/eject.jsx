import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/v/v-awcbb2v.css';
import '../../css/n/nd9jpvbgn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="v-awcbb2v"/><path class="nd9jpvbgn"/></g>`,
		"fallback": "kubai-duotone:eject",
	});
}

export default Component;
