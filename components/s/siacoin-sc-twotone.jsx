import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/pt-5-7b8m.css';
import '../../css/a/ap4vhkb9k.css';
import '../../css/d/dmz-0sbre.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="pt-5-7b8m"/><path class="ap4vhkb9k"/><path class="dmz-0sbre"/></g>`,
		"fallback": "fmicon:siacoin-sc-twotone",
	});
}

export default Component;
