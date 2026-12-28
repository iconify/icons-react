import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/h/hk5m6n0wz.css';
import '../../css/a/a58yd3b9n.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="hk5m6n0wz"/><path class="a58yd3b9n"/></g>`,
		"fallback": "kubai-duotone:rewind",
	});
}

export default Component;
