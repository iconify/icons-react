import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/f/fatpkha3h.css';
import '../../css/w/wu13tacsd.css';
import '../../css/k/kq2jb2b9x.css';
import '../../css/d/d0q_dgbni.css';
import '../../css/s/ssclh5zpm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="fatpkha3h wm-shadow"/><path class="wu13tacsd"/><path class="kq2jb2b9x"/><path class="d0q_dgbni"/><path class="ssclh5zpm"/></g>`,
		"fallback": "withicons-retro:ice-cream-bowl",
	});
}

export default Component;
