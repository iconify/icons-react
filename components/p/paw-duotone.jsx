import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zthpgcm6v.css';
import '../../css/w/w0e8msb3u.css';
import '../../css/q/q-_ckfbcu.css';
import '../../css/v/vb7ys7bzs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="zthpgcm6v"/><path class="w0e8msb3u"/><path class="q-_ckfbcu"/><path class="vb7ys7bzs"/><path class="zthpgcm6v"/><path class="w0e8msb3u"/><path class="q-_ckfbcu"/><path class="vb7ys7bzs"/></g>`,
		"fallback": "kineticons:paw-duotone",
	});
}

export default Component;
