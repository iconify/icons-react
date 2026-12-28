import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bwdngs43q.css';
import '../../css/m/mas6-pbog.css';
import '../../css/k/ka8k-dy1e.css';
import '../../css/p/ppwyb5sxf.css';
import '../../css/q/qikj1inwv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bwdngs43q"/><path class="mas6-pbog"/><path class="ka8k-dy1e"/><path class="ppwyb5sxf"/><path class="qikj1inwv"/></g>`,
		"fallback": "kubai-line:pen-tool-ai",
	});
}

export default Component;
