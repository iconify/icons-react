import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mnl82yq0c.css';
import '../../css/l/lih2_fbbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mnl82yq0c"/><path class="lih2_fbbb"/></g>`,
		"fallback": "reicon:hugging-face",
	});
}

export default Component;
