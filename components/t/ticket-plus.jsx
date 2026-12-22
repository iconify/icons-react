import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/t/tsocuqdbb.css';
import '../../css/l/lz8mldusb.css';
import '../../css/l/lu7o5acmx.css';
import '../../css/b/brzzpeb9c.css';
import '../../css/n/n9-oscc9a.css';
import '../../css/l/lma0nqgxu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="tsocuqdbb"/><path class="lz8mldusb"/><path class="lu7o5acmx"/><path class="brzzpeb9c"/><path class="n9-oscc9a"/><path class="lma0nqgxu"/></g>`,
		"fallback": "matita:ticket-plus",
	});
}

export default Component;
