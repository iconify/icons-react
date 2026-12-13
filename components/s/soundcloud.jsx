import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xpphy__4v.css';
import '../../css/c/cmdsudahr.css';
import '../../css/l/lac79jbbn.css';
import '../../css/e/eozi-ih-e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xpphy__4v"/><path class="cmdsudahr"/><path class="lac79jbbn"/><path class="eozi-ih-e"/></g>`,
		"fallback": "iconaut:soundcloud",
	});
}

export default Component;
