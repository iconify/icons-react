import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iz91zozoh.css';
import '../../css/l/lk_bceryr.css';
import '../../css/y/y1qec7b1u.css';
import '../../css/f/fqc6w8b5l.css';
import '../../css/o/o-slvjo4a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="iz91zozoh"/><path class="lk_bceryr"/><path class="y1qec7b1u"/><path class="fqc6w8b5l"/><path class="o-slvjo4a"/></g>`,
		"fallback": "kineticons:briefcase-plus-duotone",
	});
}

export default Component;
