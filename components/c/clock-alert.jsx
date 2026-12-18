import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zmlhpbb4w.css';
import '../../css/a/a5y6-yh5c.css';
import '../../css/t/tfs7l7uuy.css';
import '../../css/t/tf_vg1vqr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="zmlhpbb4w"/><path class="a5y6-yh5c"/><path class="tfs7l7uuy"/><path class="tf_vg1vqr"/></g>`,
		"fallback": "kubai-line:clock-alert",
	});
}

export default Component;
