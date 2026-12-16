import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/u/u9a5labme.css';
import '../../css/w/wqstm9bzi.css';
import '../../css/j/jhie_acla.css';
import '../../css/w/w3732m2nq.css';
import '../../css/a/aj2zb1ivw.css';
import '../../css/b/bel_5c4jw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="u9a5labme"/><path class="wqstm9bzi"/><path class="jhie_acla wm-k"/><path class="w3732m2nq wm-a"/><path class="aj2zb1ivw"/><path class="bel_5c4jw"/></g>`,
		"fallback": "withicons-kawaii:banana",
	});
}

export default Component;
