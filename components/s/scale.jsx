import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sdwarxh-d.css';
import '../../css/l/lw5s7fc-t.css';
import '../../css/r/rb-sugb0e.css';
import '../../css/j/jgtis7b9v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="sdwarxh-d"/><path class="lw5s7fc-t wm-k"/><path class="rb-sugb0e wm-a"/><path class="jgtis7b9v wm-deco"/></g>`,
		"fallback": "withicons-kawaii:scale",
	});
}

export default Component;
