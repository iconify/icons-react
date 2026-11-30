import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/audhcpbmt.css';
import '../../css/n/natorxhie.css';
import '../../css/p/pg28r4vlv.css';
import '../../css/h/ha6qyjbyq.css';
import '../../css/l/l88jzu0nn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="audhcpbmt"/><path class="natorxhie"/><path class="pg28r4vlv"/><path class="ha6qyjbyq"/><path class="l88jzu0nn"/></g>`,
		"fallback": "kineticons:layers-arrow-up-duotone",
	});
}

export default Component;
