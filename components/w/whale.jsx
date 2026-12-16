import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/njn8t3b8g.css';
import '../../css/w/weuhf5u4i.css';
import '../../css/v/v_9iahb5b.css';
import '../../css/b/b5hrdlrap.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="njn8t3b8g wm-k"/><path class="weuhf5u4i"/><path class="v_9iahb5b"/><path class="b5hrdlrap wm-s"/></g>`,
		"fallback": "withicons-bauhaus:whale",
	});
}

export default Component;
