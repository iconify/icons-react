import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtj-xccdg.css';
import '../../css/r/ri23fjhzm.css';
import '../../css/a/arq593bkp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qtj-xccdg"/><path class="ri23fjhzm"/><path class="arq593bkp"/></g>`,
		"fallback": "kineticons:zodiac-sagittarius",
	});
}

export default Component;
