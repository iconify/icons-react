import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/itwnogb2i.css';
import '../../css/e/ecy14mest.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="itwnogb2i"/><path class="ecy14mest"/></g>`,
		"fallback": "kubai-line:cloud-cog",
	});
}

export default Component;
