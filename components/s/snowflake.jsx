import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rqeoocl3h.css';
import '../../css/r/r7cittb5d.css';
import '../../css/s/s-rlobb9g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="rqeoocl3h wm-k"/><path class="r7cittb5d wm-a"/><path class="s-rlobb9g wm-deco"/></g>`,
		"fallback": "withicons-kawaii:snowflake",
	});
}

export default Component;
