import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l4shscbig.css';
import '../../css/b/b879pvl6u.css';
import '../../css/p/p0jioc1jc.css';
import '../../css/r/rw6s4zb2o.css';
import '../../css/v/v3_rrppmu.css';
import '../../css/g/gx8nls0ez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l4shscbig wm-shadow"/><path class="b879pvl6u wm-shadow"/><path class="p0jioc1jc"/><path class="rw6s4zb2o"/><path class="v3_rrppmu"/><path class="gx8nls0ez"/></g>`,
		"fallback": "withicons-brutal:washing-machine",
	});
}

export default Component;
