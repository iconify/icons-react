import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m40s8qb1e.css';
import '../../css/c/cgwmnbmon.css';
import '../../css/h/he5vodbhp.css';
import '../../css/r/r-y9q7eyb.css';
import '../../css/b/b5r_fo34v.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="m40s8qb1e"/><path class="cgwmnbmon"/><path class="he5vodbhp wm-shine"/><path class="r-y9q7eyb wm-k"/><path class="b5r_fo34v wm-a"/><path class="e78k15v9f wm-deco"/></g>`,
		"fallback": "withicons-kawaii:file-archive",
	});
}

export default Component;
