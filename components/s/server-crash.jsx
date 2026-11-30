import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i-m5ztbah.css';
import '../../css/n/nmrdzwq6o.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/o/om4utiboj.css';
import '../../css/j/jx4xkzjcb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="i-m5ztbah"/><path class="nmrdzwq6o"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="om4utiboj"/><path class="jx4xkzjcb"/></g>`,
		"fallback": "kubai-line:server-crash",
	});
}

export default Component;
