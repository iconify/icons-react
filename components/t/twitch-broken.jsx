import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/l/l6jwyyb4i.css';
import '../../css/m/mhfgenk3f.css';
import '../../css/b/bs9njobkk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="l6jwyyb4i"/><path class="mhfgenk3f"/><path class="bs9njobkk"/></g>`,
		"fallback": "fmicon:twitch-broken",
	});
}

export default Component;
