import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w98ezubau.css';
import '../../css/p/pnjo7b36v.css';
import '../../css/c/cqoe4sbah.css';
import '../../css/w/w5kcn8f7z.css';
import '../../css/a/aob-x7bdz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="w98ezubau wm-k"/><path class="pnjo7b36v wm-a"/><path class="cqoe4sbah wm-k"/><path class="w5kcn8f7z wm-a"/><path class="aob-x7bdz wm-a"/></g>`,
		"fallback": "withicons:egg-fried-duo",
	});
}

export default Component;
