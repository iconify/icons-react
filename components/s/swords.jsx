import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/g/glixzbcbu.css';
import '../../css/x/x3zzpfbng.css';
import '../../css/s/skylp7brq.css';
import '../../css/o/o9krk31iu.css';
import '../../css/s/scp6prbnk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="glixzbcbu wm-shadow"/><path class="wm-shadow x3zzpfbng"/><path class="skylp7brq"/><path class="o9krk31iu"/><path class="scp6prbnk"/></g>`,
		"fallback": "withicons-brutal:swords",
	});
}

export default Component;
