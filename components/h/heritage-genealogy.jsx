import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/f36tfjbpm.css';
import '../../css/x/xujrmmk8q.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="f36tfjbpm"/><path class="xujrmmk8q"/>`,
		"fallback": "selfhst:heritage-genealogy",
	});
}

export default Component;
