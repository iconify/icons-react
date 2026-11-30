import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k339dzb1q.css';
import '../../css/i/iapw0jb5p.css';
import '../../css/m/mqli1vsiw.css';
import '../../css/o/owygvpbcl.css';
import '../../css/l/le70xybxq.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k339dzb1q"/><path class="iapw0jb5p"/><path class="mqli1vsiw"/><path class="owygvpbcl"/><path class="le70xybxq"/><path class="w86mmpmor"/><path class="iapw0jb5p"/></g>`,
		"fallback": "kineticons:door-closed-package-duotone",
	});
}

export default Component;
