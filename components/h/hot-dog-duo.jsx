import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iat3z0izw.css';
import '../../css/j/j4n3mq5sd.css';
import '../../css/n/n_dirfihj.css';
import '../../css/i/im_nw39lp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iat3z0izw"/><path class="j4n3mq5sd wm-a"/><path class="n_dirfihj"/><path class="im_nw39lp wm-a"/></g>`,
		"fallback": "withicons:hot-dog-duo",
	});
}

export default Component;
