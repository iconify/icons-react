import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/u/uwzyqjbqb.css';
import '../../css/m/mrj0-yb3h.css';
import '../../css/j/j2_wby0te.css';
import '../../css/l/lanl0ebiz.css';
import '../../css/s/szditwjfp.css';
import '../../css/b/blepmuxvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="uwzyqjbqb"/><path class="mrj0-yb3h"/><path class="j2_wby0te"/><path class="lanl0ebiz"/><path class="szditwjfp"/><path class="blepmuxvi"/></g>`,
		"fallback": "fmicon:menu-board-twotone",
	});
}

export default Component;
