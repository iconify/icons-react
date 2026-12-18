import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/p/pwsfhhbgr.css';
import '../../css/u/uudth5y_m.css';
import '../../css/a/ajtfsnb4d.css';
import '../../css/d/d_qc_g94z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="pwsfhhbgr"/><line x1="6" x2="10.5" y1="6" y2="6"/><circle class="uudth5y_m"/><path class="ajtfsnb4d"/><circle class="d_qc_g94z"/></g>`,
		"fallback": "nodo:game-console",
	});
}

export default Component;
