import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g476-sbyw.css';
import '../../css/v/v4vo99bux.css';
import '../../css/i/im4ornbqh.css';
import '../../css/y/y3hz9zb3g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g476-sbyw"/><path class="v4vo99bux wm-a"/><path class="im4ornbqh"/><path class="wm-s y3hz9zb3g"/></g>`,
		"fallback": "withicons:pichkari-duo",
	});
}

export default Component;
