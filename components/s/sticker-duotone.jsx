import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c2dvy5bdn.css';
import '../../css/z/zmuljubko.css';
import '../../css/f/fozu75u1u.css';
import '../../css/i/i90ro-b9c.css';
import '../../css/v/vcgvwpbbv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="c2dvy5bdn"/><path class="c2dvy5bdn"/><path class="zmuljubko"/><path class="fozu75u1u"/><path class="i90ro-b9c"/><path class="vcgvwpbbv"/></g>`,
		"fallback": "kineticons:sticker-duotone",
	});
}

export default Component;
