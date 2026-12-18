import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/a/aao_vt1rr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="aao_vt1rr"/>`,
		"fallback": "octicon:workflow-ai-24",
	});
}

export default Component;
