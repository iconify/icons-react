import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m5hvigbmi.css';
import '../../css/r/rdb4pqcid.css';
import '../../css/c/cgi6aebyp.css';
import '../../css/j/jes-ovvpz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="m5hvigbmi"/><path class="rdb4pqcid wm-s"/><path class="cgi6aebyp"/><path class="jes-ovvpz wm-a"/></g>`,
		"fallback": "withicons:server-crash-duo",
	});
}

export default Component;
