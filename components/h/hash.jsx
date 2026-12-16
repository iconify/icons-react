import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bxta5ebsc.css';
import '../../css/j/jeaohcbcv.css';
import '../../css/r/r6wnw272x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="bxta5ebsc wm-k"/><path class="jeaohcbcv wm-a"/><path class="r6wnw272x wm-deco"/></g>`,
		"fallback": "withicons-kawaii:hash",
	});
}

export default Component;
