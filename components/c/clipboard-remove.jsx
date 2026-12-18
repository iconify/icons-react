import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/woxzi003r.css';
import '../../css/a/anz0zgr1w.css';
import '../../css/o/olau19snx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="woxzi003r"/><path class="anz0zgr1w"/><path class="olau19snx"/></g>`,
		"fallback": "biskit:clipboard-remove",
	});
}

export default Component;
