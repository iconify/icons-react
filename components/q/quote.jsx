import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lmdbi8btb.css';
import '../../css/v/vx_nrcuzu.css';
import '../../css/e/ep4fu9b9w.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="lmdbi8btb"/><path class="vx_nrcuzu wm-shine"/><path class="ep4fu9b9w"/><path class="mkxt1ktfx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:quote",
	});
}

export default Component;
