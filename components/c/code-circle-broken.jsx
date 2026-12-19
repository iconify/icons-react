import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/x2-_0mvmy.css';
import '../../css/b/bd77mib1q.css';
import '../../css/d/dgivavb0k.css';
import '../../css/z/z-tmt_byv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="x2-_0mvmy"/><path class="bd77mib1q"/><path class="dgivavb0k"/><path class="z-tmt_byv"/></g>`,
		"fallback": "fmicon:code-circle-broken",
	});
}

export default Component;
