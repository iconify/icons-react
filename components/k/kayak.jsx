import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/vt5djrb-u.css';
import '../../css/i/iouiogbbe.css';
import '../../css/z/z3fhjfb9x.css';
import '../../css/r/r7yhyhb4y.css';
import '../../css/a/a9dfdu2yn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="vt5djrb-u wm-k"/><path class="iouiogbbe wm-k"/><path class="wm-k z3fhjfb9x"/><path class="r7yhyhb4y wm-k"/><path class="a9dfdu2yn wm-a"/>`,
		"fallback": "withicons-bauhaus:kayak",
	});
}

export default Component;
