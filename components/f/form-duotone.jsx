import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/atdyumbrx.css';
import '../../css/t/temzuuq0c.css';
import '../../css/q/q80k6r44u.css';
import '../../css/p/p1__fcbjz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="atdyumbrx"/><path class="temzuuq0c"/><path class="q80k6r44u"/><path class="p1__fcbjz"/><path class="atdyumbrx"/><path class="temzuuq0c"/></g>`,
		"fallback": "kineticons:form-duotone",
	});
}

export default Component;
