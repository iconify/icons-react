import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vhwao-7ne.css';
import '../../css/w/wffzbhbyq.css';
import '../../css/f/fkmwl2bcq.css';
import '../../css/c/c-7ntbc3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vhwao-7ne"/><path class="wffzbhbyq"/></g><path class="fkmwl2bcq"/><path class="c-7ntbc3d"/></g>`,
		"fallback": "fmicon:youtube-duotone",
	});
}

export default Component;
