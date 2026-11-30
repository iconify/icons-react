import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/x5x16-bdw.css';
import '../../css/c/ckn81171o.css';
import '../../css/s/s_uippdbk.css';
import '../../css/t/tr3frx9dn.css';
import '../../css/x/x-c8qaclt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="x5x16-bdw"/><path class="ckn81171o"/><path class="s_uippdbk"/><path class="tr3frx9dn"/><path class="x-c8qaclt"/></g>`,
		"fallback": "kubai-line:server",
	});
}

export default Component;
