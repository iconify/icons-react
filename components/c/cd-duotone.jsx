import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/y/yamg4jbks.css';
import '../../css/b/b84i6sbup.css';
import '../../css/o/o2v_ddc8j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="yamg4jbks"/></g><path class="b84i6sbup"/><path class="o2v_ddc8j"/></g>`,
		"fallback": "fmicon:cd-duotone",
	});
}

export default Component;
