import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/s755496ey.css';
import '../../css/w/wddue4ktz.css';
import '../../css/k/ks4-y13_t.css';
import '../../css/x/xylxbi68f.css';
import '../../css/m/mkxt1ktfx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="s755496ey"/><path class="wddue4ktz wm-shine"/><path class="ks4-y13_t wm-k"/><path class="wm-a xylxbi68f"/><path class="mkxt1ktfx wm-deco"/></g>`,
		"fallback": "withicons-kawaii:pencil",
	});
}

export default Component;
