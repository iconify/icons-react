import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wk3yhmypy.css';
import '../../css/j/jggwte4dz.css';
import '../../css/f/fnqqe5b5e.css';
import '../../css/o/oavb46-pc.css';
import '../../css/v/vo6utbmks.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wk3yhmypy"/><path class="jggwte4dz wm-shine"/><path class="fnqqe5b5e wm-k"/><path class="oavb46-pc wm-a"/><path class="vo6utbmks wm-s"/><path class="s0uyn-7lz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:trash-x",
	});
}

export default Component;
