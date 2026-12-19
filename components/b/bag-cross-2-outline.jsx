import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/baejdvrqv.css';
import '../../css/p/pyl32ccma.css';
import '../../css/x/xwgncebnz.css';
import '../../css/p/pc-ft9b2y.css';
import '../../css/k/k8xyeseiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="baejdvrqv"/><path class="pyl32ccma"/><path class="xwgncebnz"/><path class="pc-ft9b2y"/><path class="k8xyeseiz"/></g>`,
		"fallback": "fmicon:bag-cross-2-outline",
	});
}

export default Component;
