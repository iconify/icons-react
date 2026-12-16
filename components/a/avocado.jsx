import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/y/y2zowsvrf.css';
import '../../css/h/heqf7xqdr.css';
import '../../css/x/xsdje2vkk.css';
import '../../css/j/jqnrj60_w.css';
import '../../css/n/nalddwb-a.css';
import '../../css/h/h8ox0gbkz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow y2zowsvrf"/><path class="heqf7xqdr"/><path class="xsdje2vkk"/><path class="jqnrj60_w"/><path class="nalddwb-a"/><path class="h8ox0gbkz"/></g>`,
		"fallback": "withicons-retro:avocado",
	});
}

export default Component;
