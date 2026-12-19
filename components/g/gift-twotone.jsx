import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/x/xs83-0lts.css';
import '../../css/c/c5mf0sgjz.css';
import '../../css/p/p0mx1xs6k.css';
import '../../css/b/b2mfl-vdp.css';
import '../../css/g/ghlckzkbl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="xs83-0lts"/><path class="c5mf0sgjz"/><path class="p0mx1xs6k"/><path class="b2mfl-vdp"/><path class="ghlckzkbl"/></g>`,
		"fallback": "fmicon:gift-twotone",
	});
}

export default Component;
