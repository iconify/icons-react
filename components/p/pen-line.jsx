import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t0x4sj40f.css';
import '../../css/d/dcnahmb-u.css';
import '../../css/n/n8dt_0b8w.css';
import '../../css/s/sftlf2ivq.css';
import '../../css/r/r2b6r36-w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="t0x4sj40f"/><path class="dcnahmb-u wm-shine"/><path class="n8dt_0b8w wm-k"/><path class="sftlf2ivq wm-a"/><path class="r2b6r36-w wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pen-line",
	});
}

export default Component;
