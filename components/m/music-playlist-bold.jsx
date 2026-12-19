import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uny7bjb1m.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/c/cdpxu3k1r.css';
import '../../css/r/rsljafb8t.css';
import '../../css/o/oxse27weh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uny7bjb1m"/><path class="gskxdgb5q"/><path class="cdpxu3k1r"/><path class="rsljafb8t"/><path class="oxse27weh"/></g>`,
		"fallback": "fmicon:music-playlist-bold",
	});
}

export default Component;
