import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bbuekyn5q.css';
import '../../css/k/kefjp09oc.css';
import '../../css/n/ng0mmonst.css';
import '../../css/k/kia_s6wbl.css';
import '../../css/v/v3fzttb9l.css';
import '../../css/z/z59j-ib0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="bbuekyn5q wm-deco"/><path class="kefjp09oc wm-deco"/><path class="ng0mmonst wm-deco"/><path class="kia_s6wbl wm-k"/><path class="v3fzttb9l wm-a"/><path class="wm-s z59j-ib0g"/></g>`,
		"fallback": "withicons:toggle-right-blueprint",
	});
}

export default Component;
