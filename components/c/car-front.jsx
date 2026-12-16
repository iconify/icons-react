import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/lmyzw5wvc.css';
import '../../css/q/qsvthsbqf.css';
import '../../css/k/knfgqwk-t.css';
import '../../css/t/t23vlcl0v.css';
import '../../css/b/b2nufm5_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="lmyzw5wvc wm-shadow"/><path class="qsvthsbqf wm-shadow"/><path class="knfgqwk-t"/><path class="t23vlcl0v"/><path class="b2nufm5_s"/></g>`,
		"fallback": "withicons-brutal:car-front",
	});
}

export default Component;
