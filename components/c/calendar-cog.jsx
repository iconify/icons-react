import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/a/an9xj5b4f.css';
import '../../css/p/pa9tfzbhp.css';
import '../../css/f/f4ghwab9m.css';
import '../../css/o/okut17bau.css';
import '../../css/w/wdeaklb9s.css';
import '../../css/p/ppfxjjb4o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="an9xj5b4f wm-shadow"/><path class="pa9tfzbhp"/><path class="f4ghwab9m"/><path class="okut17bau"/><path class="wdeaklb9s"/><path class="ppfxjjb4o"/></g>`,
		"fallback": "withicons-retro:calendar-cog",
	});
}

export default Component;
