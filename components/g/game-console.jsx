import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/y/y20x2hbru.css';
import '../../css/c/c2yw2ebib.css';
import '../../css/z/zve_5pu7u.css';
import '../../css/y/y9ct1bbff.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="y20x2hbru"/><path class="c2yw2ebib"/><path class="zve_5pu7u"/><path class="y9ct1bbff"/></g>`,
		"fallback": "kubai-duotone:game-console",
	});
}

export default Component;
