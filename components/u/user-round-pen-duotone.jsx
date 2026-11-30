import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xeib8bm4l.css';
import '../../css/y/yu1df4bku.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/x/xemszkb7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xeib8bm4l"/><path class="yu1df4bku"/><path class="jftc9fpkx"/><path class="xemszkb7g"/><path class="yu1df4bku"/><path class="jftc9fpkx"/></g>`,
		"fallback": "kineticons:user-round-pen-duotone",
	});
}

export default Component;
