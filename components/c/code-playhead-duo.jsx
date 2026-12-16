import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ii5ycac-b.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/of44hm56s.css';
import '../../css/q/qdn4pmbua.css';
import '../../css/z/zuqzdjb-f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ii5ycac-b secondary"/><g class="dt0cm9dhy primary"><path class="of44hm56s"/><path class="qdn4pmbua"/><path class="zuqzdjb-f"/></g>`,
		"fallback": "iconaut:code-playhead-duo",
	});
}

export default Component;
