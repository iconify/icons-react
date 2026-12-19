import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/s/sa3yqpbyo.css';
import '../../css/b/b84i6sbup.css';
import '../../css/m/mq72jeldc.css';
import '../../css/y/y15ig1b5z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="sa3yqpbyo"/></g><path class="b84i6sbup"/><path class="mq72jeldc"/><path class="y15ig1b5z"/></g>`,
		"fallback": "fmicon:arrow-right-3-duotone",
	});
}

export default Component;
