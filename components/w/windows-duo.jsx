import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t__snrb1f.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x8liuteib.css';
import '../../css/i/ia593r83i.css';
import '../../css/s/sa7tewg_k.css';
import '../../css/j/jnwmwjgoe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary t__snrb1f"/><g class="dt0cm9dhy primary"><path class="x8liuteib"/><path class="ia593r83i"/><path class="sa7tewg_k"/><path class="jnwmwjgoe"/></g>`,
		"fallback": "iconaut:windows-duo",
	});
}

export default Component;
