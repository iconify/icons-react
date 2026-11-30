import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/m/md5hbgkbg.css';
import '../../css/f/fir9r3jjn.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="md5hbgkbg"/><path class="fir9r3jjn"/></g>`,
		"fallback": "kubai-duotone:fast-forward",
	});
}

export default Component;
