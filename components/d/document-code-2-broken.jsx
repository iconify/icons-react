import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xv5d2kbdg.css';
import '../../css/m/m3fcph9mv.css';
import '../../css/u/ur4hvhm8g.css';
import '../../css/d/dl0bu9nib.css';
import '../../css/q/qgjpx4bic.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xv5d2kbdg"/><path class="m3fcph9mv"/><path class="ur4hvhm8g"/><path class="dl0bu9nib"/><path class="qgjpx4bic"/></g>`,
		"fallback": "fmicon:document-code-2-broken",
	});
}

export default Component;
