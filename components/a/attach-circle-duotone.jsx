import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/z/ziris6rkt.css';
import '../../css/s/snp96wbhv.css';
import '../../css/b/b84i6sbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ziris6rkt"/></g><path class="snp96wbhv"/><path class="b84i6sbup"/></g>`,
		"fallback": "fmicon:attach-circle-duotone",
	});
}

export default Component;
