import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/wtv61e_1u.css';
import '../../css/o/oatxzabrx.css';
import '../../css/c/c8hm12jmq.css';
import '../../css/f/fxmj33hly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="wtv61e_1u"/><path class="oatxzabrx"/></g><path class="c8hm12jmq"/><path class="fxmj33hly"/></g>`,
		"fallback": "fmicon:backward-duotone",
	});
}

export default Component;
