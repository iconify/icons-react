import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/r6jcm9klw.css';
import '../../css/y/ymq8g8z1f.css';
import '../../css/s/s16gmkbml.css';
import '../../css/i/i2x_7xbvh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="r6jcm9klw"/><path class="wm-a ymq8g8z1f"/><path class="s16gmkbml wm-k"/><path class="i2x_7xbvh wm-a"/></g>`,
		"fallback": "withicons:folder-closed-sketch",
	});
}

export default Component;
