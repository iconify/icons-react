import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cq8ylubzw.css';
import '../../css/s/s9etivblf.css';
import '../../css/h/h3tcbwu_s.css';
import '../../css/v/vuphhy0uj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="cq8ylubzw"/><path class="s9etivblf wm-k"/><path class="h3tcbwu_s wm-a"/><path class="vuphhy0uj wm-deco"/></g>`,
		"fallback": "withicons-kawaii:bluetooth-connected",
	});
}

export default Component;
