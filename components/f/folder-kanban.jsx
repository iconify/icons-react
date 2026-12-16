import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/i/ig50veboi.css';
import '../../css/c/cdj5e1p9p.css';
import '../../css/y/y55sdacia.css';
import '../../css/i/ic-5d8bnu.css';
import '../../css/a/ale619bgl.css';
import '../../css/f/ftngv7boi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="ig50veboi wm-shadow"/><path class="cdj5e1p9p"/><path class="y55sdacia"/><path class="ic-5d8bnu"/><path class="ale619bgl"/><path class="ftngv7boi"/></g>`,
		"fallback": "withicons-retro:folder-kanban",
	});
}

export default Component;
