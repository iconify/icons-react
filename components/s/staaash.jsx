import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/v6h19megd.css';
import '../../css/u/us-z90bou.css';
import '../../css/o/od-kmubqo.css';
import '../../css/h/hn3hlsbfy.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="v6h19megd"/><rect class="us-z90bou"/><path class="od-kmubqo"/><rect class="hn3hlsbfy"/>`,
		"fallback": "selfhst:staaash",
	});
}

export default Component;
