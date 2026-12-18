import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/a/amjgkacda.css';
import '../../css/h/hrfs_43nb.css';
import '../../css/r/r9qyii2ku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="amjgkacda"/><path class="hrfs_43nb"/><path class="r9qyii2ku"/></g>`,
		"fallback": "kubai-line:message-square-warning",
	});
}

export default Component;
