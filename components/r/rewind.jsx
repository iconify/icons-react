import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cwtnwembl.css';
import '../../css/z/zzwt_cbyn.css';
import '../../css/o/olpig5r6c.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cwtnwembl"/><path class="zzwt_cbyn"/><path class="olpig5r6c"/></g>`,
		"fallback": "kubai-duotone:rewind",
	});
}

export default Component;
