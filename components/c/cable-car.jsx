import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/v/voi94e9tk.css';
import '../../css/b/bi9s7zb-u.css';
import '../../css/v/v1l-j0u4w.css';
import '../../css/d/dv57jcc5n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="voi94e9tk wm-k"/><path class="bi9s7zb-u wm-k"/><path class="v1l-j0u4w wm-k"/><path class="dv57jcc5n wm-k"/>`,
		"fallback": "withicons-bauhaus:cable-car",
	});
}

export default Component;
