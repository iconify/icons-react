import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cx89x0llr.css';
import '../../css/w/w1yxckbnp.css';
import '../../css/o/oxrm_7b6y.css';
import '../../css/t/th1nlyyho.css';
import '../../css/l/lgevanjyn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cx89x0llr"/><path class="w1yxckbnp wm-shine"/><path class="oxrm_7b6y wm-k"/><path class="th1nlyyho wm-a"/><path class="lgevanjyn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:package-open",
	});
}

export default Component;
