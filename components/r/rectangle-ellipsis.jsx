import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jt1y_jb9k.css';
import '../../css/d/d2uz7wt6c.css';
import '../../css/i/i_568hb0c.css';
import '../../css/c/cdimwqb2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="jt1y_jb9k wm-k"/><path class="d2uz7wt6c wm-k"/><path class="i_568hb0c wm-k"/><path class="cdimwqb2f wm-a"/></g>`,
		"fallback": "withicons-anime:rectangle-ellipsis",
	});
}

export default Component;
