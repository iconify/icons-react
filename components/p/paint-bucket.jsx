import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/g/gcp7yi9px.css';
import '../../css/r/rwkrgobga.css';
import '../../css/l/l3dp4vbjf.css';
import '../../css/j/j_6vczm2z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="gcp7yi9px"/><path class="rwkrgobga"/><path class="l3dp4vbjf"/><path class="j_6vczm2z"/></g>`,
		"fallback": "matita:paint-bucket",
	});
}

export default Component;
