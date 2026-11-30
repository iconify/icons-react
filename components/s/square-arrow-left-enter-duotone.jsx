import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/g/gx3hj23px.css';
import '../../css/a/avp4t94gz.css';
import '../../css/u/unbe7cbkw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="gx3hj23px"/><path class="avp4t94gz"/><path class="unbe7cbkw"/></g>`,
		"fallback": "kineticons:square-arrow-left-enter-duotone",
	});
}

export default Component;
