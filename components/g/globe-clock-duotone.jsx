import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bz-juccva.css';
import '../../css/y/yxjw7_bxa.css';
import '../../css/u/uvza8hb_a.css';
import '../../css/r/rreuynbwq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="bz-juccva"/><path class="yxjw7_bxa"/><path class="uvza8hb_a"/><path class="rreuynbwq"/></g>`,
		"fallback": "lucide-extended:globe-clock-duotone",
	});
}

export default Component;
