import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mftew__1g.css';
import '../../css/x/xb48rekej.css';
import '../../css/y/yd61io_pq.css';
import '../../css/q/qa1fozq3d.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="mftew__1g"/><path class="xb48rekej"/><path class="yd61io_pq"/><path class="qa1fozq3d"/>`,
		"fallback": "flag:mr-4x3",
	});
}

export default Component;
