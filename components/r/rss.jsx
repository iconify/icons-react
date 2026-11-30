import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/h/hlu6isspo.css';
import '../../css/l/lb7ohsbgh.css';
import '../../css/o/orb-embiu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="hlu6isspo"/><path class="lb7ohsbgh"/><path class="orb-embiu"/></g>`,
		"fallback": "kubai-line:rss",
	});
}

export default Component;
