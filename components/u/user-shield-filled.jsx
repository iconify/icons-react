import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/le70d63gl.css';
import '../../css/u/uie3bfjct.css';
import '../../css/x/xu5ev5e_g.css';
import '../../css/g/gpifw7shz.css';
import '../../css/n/nyeqy1xus.css';
import '../../css/v/vftmbtb4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="le70d63gl"/><path class="uie3bfjct"/><path class="xu5ev5e_g"/><path class="gpifw7shz"/><path class="nyeqy1xus"/><path class="vftmbtb4a"/></g>`,
		"fallback": "kineticons:user-shield-filled",
	});
}

export default Component;
