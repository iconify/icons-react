import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kluqwjbel.css';
import '../../css/w/ww21lfsnw.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/k/kt9pv4gud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kluqwjbel"/><path class="ww21lfsnw"/><path class="g5fcbqbnu"/><path class="kt9pv4gud"/></g>`,
		"fallback": "kineticons:clock-arrow-left",
	});
}

export default Component;
