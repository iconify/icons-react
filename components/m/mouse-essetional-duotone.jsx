import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/k/k6l7w8b_p.css';
import '../../css/o/o44m2kbot.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="k6l7w8b_p"/></g><path class="o44m2kbot"/><path class="b84i6sbup"/></g>`,
		"fallback": "fmicon:mouse-essetional-duotone",
	});
}

export default Component;
