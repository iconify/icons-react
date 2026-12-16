import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/h/hp2xn2n7l.css';
import '../../css/s/sxkq0ooaf.css';
import '../../css/f/f3nl6of4h.css';
import '../../css/x/xt8uezlge.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="hp2xn2n7l wm-a"/><path class="sxkq0ooaf wm-k"/><path class="f3nl6of4h wm-k"/><path class="wm-deco xt8uezlge"/></g>`,
		"fallback": "withicons:bring-to-front-blueprint",
	});
}

export default Component;
