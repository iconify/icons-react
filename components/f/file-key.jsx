import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/s/so7mw9b0c.css';
import '../../css/e/elccv904i.css';
import '../../css/a/ahjtlksti.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="so7mw9b0c"/><path class="elccv904i"/><path class="ahjtlksti"/></g>`,
		"fallback": "withicons-bauhaus:file-key",
	});
}

export default Component;
