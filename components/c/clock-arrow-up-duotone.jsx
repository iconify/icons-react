import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a_2m23b3j.css';
import '../../css/r/rlyqeqb5c.css';
import '../../css/w/wtl4ombtk.css';
import '../../css/p/p5nbenooe.css';
import '../../css/z/z-30h4ban.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a_2m23b3j"/><path class="rlyqeqb5c"/><path class="wtl4ombtk"/><path class="p5nbenooe"/><path class="z-30h4ban"/></g>`,
		"fallback": "kineticons:clock-arrow-up-duotone",
	});
}

export default Component;
