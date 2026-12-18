import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xj4krkpwh.css';
import '../../css/i/i44hv6kjt.css';
import '../../css/b/bgm-dbbgc.css';
import '../../css/c/c7h1ko16w.css';
import '../../css/c/cewwupbzu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="xj4krkpwh"/><path class="i44hv6kjt"/><path class="bgm-dbbgc"/><path class="c7h1ko16w"/><path class="cewwupbzu"/></g>`,
		"fallback": "kubai-line:wind-snow",
	});
}

export default Component;
