import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/k/kqrj7bbnx.css';
import '../../css/z/zk45cjeyy.css';
import '../../css/a/aow61j6iy.css';
import '../../css/j/jfeaqulnc.css';
import '../../css/d/d17q_3b5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="kqrj7bbnx"/><path class="zk45cjeyy"/><path class="aow61j6iy"/><path class="jfeaqulnc"/><path class="d17q_3b5n"/></g>`,
		"fallback": "biskit:gift-2",
	});
}

export default Component;
