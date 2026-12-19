import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwzyqjbqb.css';
import '../../css/r/r5zmklbqr.css';
import '../../css/j/j2_wby0te.css';
import '../../css/l/lanl0ebiz.css';
import '../../css/o/owe4vxv6f.css';
import '../../css/o/oyf2w2aof.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="uwzyqjbqb"/><path class="r5zmklbqr"/><path class="j2_wby0te"/><path class="lanl0ebiz"/><path class="owe4vxv6f"/><path class="oyf2w2aof"/></g>`,
		"fallback": "fmicon:menu-board",
	});
}

export default Component;
