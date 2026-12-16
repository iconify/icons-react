import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/hdl2klvgu.css';
import '../../css/b/b7t31mw5h.css';
import '../../css/s/sk7q39yjh.css';
import '../../css/b/b2qohnadj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="hdl2klvgu"/><path class="b7t31mw5h wm-k"/><path class="sk7q39yjh wm-a"/><path class="b2qohnadj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:webhook",
	});
}

export default Component;
