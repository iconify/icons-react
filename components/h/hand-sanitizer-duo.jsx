import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rt7zwjbnd.css';
import '../../css/j/jab19tb5r.css';
import '../../css/d/dsw0gkb3y.css';
import '../../css/k/kd5qub8gb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rt7zwjbnd"/><path class="jab19tb5r wm-a"/><path class="dsw0gkb3y"/><path class="kd5qub8gb wm-a"/></g>`,
		"fallback": "withicons:hand-sanitizer-duo",
	});
}

export default Component;
