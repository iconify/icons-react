import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/t/t0lfy1b8o.css';
import '../../css/a/a7bh-152p.css';
import '../../css/r/r4sm4sb7i.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="t0lfy1b8o"/><path class="a7bh-152p wm-k"/><path class="r4sm4sb7i wm-a"/><path class="rh9qoibkn wm-deco"/></g>`,
		"fallback": "withicons-kawaii:drafting-compass",
	});
}

export default Component;
