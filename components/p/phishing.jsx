import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e5r3noqox.css';
import '../../css/m/mtj9-o60i.css';
import '../../css/d/dgdzr9byq.css';
import '../../css/u/uz17ewbgo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="e5r3noqox"/><path class="mtj9-o60i"/><circle class="dgdzr9byq"/><path class="uz17ewbgo"/></g>`,
		"fallback": "nodo:phishing",
	});
}

export default Component;
