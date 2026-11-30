import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/covoqzbev.css';
import '../../css/y/y372pxjnd.css';
import '../../css/e/ec_f8ybsf.css';
import '../../css/s/s35yodanj.css';
import '../../css/e/er1yoeb2r.css';
import '../../css/z/z475fobui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="covoqzbev"/><path class="y372pxjnd"/><path class="ec_f8ybsf"/><path class="s35yodanj"/><path class="er1yoeb2r"/><path class="z475fobui"/></g>`,
		"fallback": "kineticons:antenna",
	});
}

export default Component;
