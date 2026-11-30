import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ammae8b9m.css';
import '../../css/m/mvn96nb-r.css';
import '../../css/l/lgk2jsbps.css';
import '../../css/d/duyzl7a3k.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ammae8b9m"/><path class="mvn96nb-r"/><path class="lgk2jsbps"/><path class="duyzl7a3k"/></g>`,
		"fallback": "kineticons:zodiac-scorpio",
	});
}

export default Component;
