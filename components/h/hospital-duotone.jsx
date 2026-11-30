import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/u0_d6sbrj.css';
import '../../css/h/hgjyjobhk.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/m/m9fue2b8h.css';
import '../../css/b/bs7qipb-w.css';
import '../../css/i/iosag-ytp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="u0_d6sbrj"/><path class="hgjyjobhk"/><path class="r1f1s9nql"/><path class="m9fue2b8h"/><path class="bs7qipb-w"/><path class="iosag-ytp"/></g>`,
		"fallback": "kineticons:hospital-duotone",
	});
}

export default Component;
