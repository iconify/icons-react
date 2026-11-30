import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/odnh28bql.css';
import '../../css/a/a7qqagb0z.css';
import '../../css/y/yi-chbbav.css';
import '../../css/r/r_v3pmbvg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="odnh28bql"/><path class="a7qqagb0z"/><path class="yi-chbbav"/><path class="r_v3pmbvg"/></g>`,
		"fallback": "kineticons:arrow-left-duotone",
	});
}

export default Component;
