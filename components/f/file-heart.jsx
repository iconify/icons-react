import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jq4w3cc3j.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/g/gdiuabcdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="jq4w3cc3j"/><path class="boz1ay-3b"/><path class="gdiuabcdn"/></g>`,
		"fallback": "kineticons:file-heart",
	});
}

export default Component;
