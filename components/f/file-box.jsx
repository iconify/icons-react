import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/oa_n4uwyi.css';
import '../../css/v/v1c-r9b3x.css';
import '../../css/e/euobswnfa.css';
import '../../css/c/cpoev7b9e.css';
import '../../css/v/vd58isbak.css';
import '../../css/f/fxoq00i7q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="oa_n4uwyi wm-k"/><path class="v1c-r9b3x wm-deco"/><path class="euobswnfa wm-k"/><path class="cpoev7b9e wm-k"/><path class="vd58isbak wm-shadow"/><path class="fxoq00i7q wm-shine"/></g>`,
		"fallback": "withicons-valentine:file-box",
	});
}

export default Component;
