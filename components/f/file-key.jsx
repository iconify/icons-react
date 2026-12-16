import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n2tdr2bic.css';
import '../../css/n/nm7u1dy6f.css';
import '../../css/n/nsscpz6ee.css';
import '../../css/i/ip9i8gcvj.css';
import '../../css/u/u7l_q6bhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="n2tdr2bic wm-k"/><path class="nm7u1dy6f wm-shine"/><path class="nsscpz6ee wm-shine"/><path class="ip9i8gcvj wm-shine"/><path class="u7l_q6bhh wm-shine"/></g>`,
		"fallback": "withicons-lunar:file-key",
	});
}

export default Component;
