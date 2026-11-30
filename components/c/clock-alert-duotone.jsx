import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vhc41sb9i.css';
import '../../css/i/iddrhtujz.css';
import '../../css/t/t79nqbbdy.css';
import '../../css/z/zysg12gyt.css';
import '../../css/g/gl3vn9r7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vhc41sb9i"/><path class="iddrhtujz"/><path class="t79nqbbdy"/><path class="zysg12gyt"/><path class="gl3vn9r7g"/></g>`,
		"fallback": "kineticons:clock-alert-duotone",
	});
}

export default Component;
