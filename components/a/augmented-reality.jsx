import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/l/lyh_imo0u.css';
import '../../css/c/c6x0sgc1z.css';
import '../../css/c/cz0h3ltge.css';
import '../../css/y/yxe96u_sr.css';
import '../../css/u/u4ac4ry1e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="lyh_imo0u"/><path class="c6x0sgc1z"/><path class="cz0h3ltge"/><path class="yxe96u_sr"/><path class="u4ac4ry1e"/></g>`,
		"fallback": "biskit:augmented-reality",
	});
}

export default Component;
