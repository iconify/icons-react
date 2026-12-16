import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ixww01tlk.css';
import '../../css/w/wu-p0vb5s.css';
import '../../css/j/jsz_1gutd.css';
import '../../css/w/wgviobw3s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ixww01tlk"/><path class="wm-a wu-p0vb5s"/><path class="jsz_1gutd"/><path class="wgviobw3s wm-a"/></g>`,
		"fallback": "withicons:person-cycling-duo",
	});
}

export default Component;
