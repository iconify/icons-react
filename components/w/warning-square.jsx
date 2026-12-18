import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/v/vpop23dbh.css';
import '../../css/o/okpml7bqz.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="vpop23dbh"/><path class="okpml7bqz"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:warning-square",
	});
}

export default Component;
