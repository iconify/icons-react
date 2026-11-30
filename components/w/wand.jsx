import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mi6q48bmr.css';
import '../../css/g/gfgyqqp3h.css';
import '../../css/d/ddqo3k3gs.css';
import '../../css/h/ht_uwabdt.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><clipPath id="SVGbCn4lbDK" clipPathUnits="userSpaceOnUse"><path class="mi6q48bmr"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="gfgyqqp3h"/><g clip-path="url(#SVGbCn4lbDK)" transform="translate(-.664 -.664)scale(1.083)"><path class="ddqo3k3gs"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="ht_uwabdt"/></g>`,
		"fallback": "kubai-duotone:wand",
	});
}

export default Component;
