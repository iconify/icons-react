import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/j/j8knk2bno.css';
import '../../css/p/pz8-p4bsv.css';
import '../../css/s/s_u803b6t.css';
import '../../css/c/c49bdlanj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="j8knk2bno"/><path class="pz8-p4bsv wm-shine"/><path class="s_u803b6t wm-k"/><path class="c49bdlanj wm-a"/></g>`,
		"fallback": "withicons-kawaii:grid-3x3",
	});
}

export default Component;
