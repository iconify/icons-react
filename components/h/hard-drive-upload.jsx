import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yb7z7ch_i.css';
import '../../css/r/r2uo44big.css';
import '../../css/g/gu6k0o97j.css';
import '../../css/u/u31zcub-j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="yb7z7ch_i"/><path class="r2uo44big"/><path class="gu6k0o97j"/><path class="u31zcub-j"/></g>`,
		"fallback": "kubai-line:hard-drive-upload",
	});
}

export default Component;
