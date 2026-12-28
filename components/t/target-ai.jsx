import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uuwivzbsr.css';
import '../../css/z/zyw4kacme.css';
import '../../css/b/b4libk0mq.css';
import '../../css/q/qeb0icuyk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uuwivzbsr"/><path class="zyw4kacme"/><path class="b4libk0mq"/><path class="qeb0icuyk"/></g>`,
		"fallback": "kubai-line:target-ai",
	});
}

export default Component;
