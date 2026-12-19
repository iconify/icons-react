import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g6_uv0vgs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="g6_uv0vgs"/>`,
		"fallback": "qingicon:ai-agent-2",
	});
}

export default Component;
