import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/b/b640qrbyg.css';
import '../../css/v/vpop23dbh.css';
import '../../css/o/okpml7bqz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="b640qrbyg"/><path class="vpop23dbh"/><path class="okpml7bqz"/></g>`,
		"fallback": "biskit:warning-badge",
	});
}

export default Component;
