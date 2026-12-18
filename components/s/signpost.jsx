import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ipq1z-bjh.css';
import '../../css/b/b-lcf4any.css';
import '../../css/q/qormogb0c.css';
import '../../css/l/lt7j86jjt.css';
import '../../css/n/n5f02lnwo.css';
import '../../css/f/f27e293xl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ipq1z-bjh"><path class="b-lcf4any"/><path class="qormogb0c"/><path class="lt7j86jjt"/><path class="n5f02lnwo"/><path class="f27e293xl"/></g>`,
		"fallback": "biskit:signpost",
	});
}

export default Component;
