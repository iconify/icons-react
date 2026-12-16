import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/mrtccounv.css';
import '../../css/c/cxw37ou2n.css';
import '../../css/s/s1c_z7b8c.css';
import '../../css/e/ep1j5v3cc.css';
import '../../css/q/qcaa1bb_b.css';
import '../../css/h/hz6b1v5fb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="mrtccounv wm-deco"/><path class="cxw37ou2n wm-deco"/><path class="s1c_z7b8c wm-k"/><path class="ep1j5v3cc wm-a"/><path class="qcaa1bb_b wm-k"/><path class="hz6b1v5fb wm-a"/></g>`,
		"fallback": "withicons:list-collapse-blueprint",
	});
}

export default Component;
