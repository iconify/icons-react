import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dy7frsb8c.css';
import '../../css/k/k_3-1yb3x.css';
import '../../css/q/qvb7uz8ix.css';
import '../../css/i/i6noovbzm.css';
import '../../css/s/s-ppciy4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dy7frsb8c"/><path class="k_3-1yb3x"/><path class="qvb7uz8ix wm-k"/><path class="i6noovbzm wm-k"/><path class="s-ppciy4a wm-shine"/></g>`,
		"fallback": "withicons-kawaii:beef",
	});
}

export default Component;
