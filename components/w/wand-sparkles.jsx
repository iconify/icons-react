import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kncm1tx0o.css';
import '../../css/e/e8w1qvdhf.css';
import '../../css/a/at7c9zbap.css';
import '../../css/b/bp9e-rbqa.css';
import '../../css/g/g7tecfbpx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="kncm1tx0o"/><path class="e8w1qvdhf wm-shine"/><path class="at7c9zbap wm-k"/><path class="bp9e-rbqa wm-a"/><path class="g7tecfbpx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:wand-sparkles",
	});
}

export default Component;
