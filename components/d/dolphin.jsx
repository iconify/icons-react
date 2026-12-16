import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/edsc3nbgu.css';
import '../../css/k/ka7zaqygt.css';
import '../../css/w/w78618ibz.css';
import '../../css/u/u_b52kaau.css';
import '../../css/i/ifd1hqbqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="edsc3nbgu wm-shadow"/><path class="ka7zaqygt"/><path class="w78618ibz"/><path class="u_b52kaau"/><path class="ifd1hqbqw"/></g>`,
		"fallback": "withicons-retro:dolphin",
	});
}

export default Component;
