import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w829if8bc.css';
import '../../css/d/d58xes95r.css';
import '../../css/l/lfs_9lvpz.css';
import '../../css/o/o_q_946hq.css';
import '../../css/o/o7ifiabfq.css';
import '../../css/y/y8p9710uj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w829if8bc"/><path class="d58xes95r"/><path class="lfs_9lvpz"/></g><path class="o_q_946hq"/><path class="o7ifiabfq"/><path class="y8p9710uj"/></g>`,
		"fallback": "fmicon:search-favorite-2-duotone",
	});
}

export default Component;
