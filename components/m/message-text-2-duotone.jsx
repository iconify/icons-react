import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vx2-p1bjy.css';
import '../../css/n/n1wbn8b-q.css';
import '../../css/e/emmf3u0hb.css';
import '../../css/e/e5zzp3bbe.css';
import '../../css/w/wbjozdb6u.css';
import '../../css/w/wu69o3z-u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vx2-p1bjy"/><path class="n1wbn8b-q"/><path class="emmf3u0hb"/></g><path class="e5zzp3bbe"/><path class="wbjozdb6u"/><path class="wu69o3z-u"/></g>`,
		"fallback": "fmicon:message-text-2-duotone",
	});
}

export default Component;
