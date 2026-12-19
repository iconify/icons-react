import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pv0uxp7hh.css';
import '../../css/i/i7wtk8bir.css';
import '../../css/c/c5y7y5btm.css';
import '../../css/c/cc79v9boh.css';
import '../../css/s/s_c_-bb3u.css';
import '../../css/j/jt4uodr5f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pv0uxp7hh"/><path class="i7wtk8bir"/><path class="c5y7y5btm"/></g><path class="cc79v9boh"/><path class="s_c_-bb3u"/><path class="jt4uodr5f"/></g>`,
		"fallback": "fmicon:volume-up-duotone",
	});
}

export default Component;
