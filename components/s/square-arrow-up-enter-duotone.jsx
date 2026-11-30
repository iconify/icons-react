import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/u/ul3vdqbel.css';
import '../../css/u/u7kde4urw.css';
import '../../css/m/mx4vdbcoq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="ul3vdqbel"/><path class="u7kde4urw"/><path class="mx4vdbcoq"/></g>`,
		"fallback": "kineticons:square-arrow-up-enter-duotone",
	});
}

export default Component;
