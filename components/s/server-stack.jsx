import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/y/y8bhaeb1r.css';
import '../../css/s/sj3zc3g_c.css';
import '../../css/r/r88u68p3s.css';
import '../../css/u/uo63ssb6h.css';
import '../../css/s/srvdklbdx.css';
import '../../css/r/r65prwb9w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="y8bhaeb1r"/><path class="sj3zc3g_c"/><path class="r88u68p3s"/><path class="uo63ssb6h"/><path class="srvdklbdx"/><path class="r65prwb9w"/></g>`,
		"fallback": "biskit:server-stack",
	});
}

export default Component;
