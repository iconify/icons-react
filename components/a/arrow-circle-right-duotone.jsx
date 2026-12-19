import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/d/denvcbdju.css';
import '../../css/b/bh1v72iad.css';
import '../../css/n/nj9vgcb2r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="denvcbdju"/></g><path class="bh1v72iad"/><path class="nj9vgcb2r"/></g>`,
		"fallback": "fmicon:arrow-circle-right-duotone",
	});
}

export default Component;
