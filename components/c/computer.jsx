import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/f7795k86u.css';
import '../../css/b/b2cevfqth.css';
import '../../css/j/jwr4c-b-c.css';
import '../../css/r/rbxvuabpi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="f7795k86u"/><path class="b2cevfqth"/><path class="jwr4c-b-c"/><path class="rbxvuabpi"/></g>`,
		"fallback": "kubai-line:computer",
	});
}

export default Component;
