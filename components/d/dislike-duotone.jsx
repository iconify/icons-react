import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gr7itac0z.css';
import '../../css/z/z2u-8kbmj.css';
import '../../css/x/x8c5sfblk.css';
import '../../css/s/s-eo7wblq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gr7itac0z"/><path class="z2u-8kbmj"/></g><path class="x8c5sfblk"/><path class="s-eo7wblq"/></g>`,
		"fallback": "fmicon:dislike-duotone",
	});
}

export default Component;
