import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k42me_bia.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/t/t5p775f_c.css';
import '../../css/w/wj-sklbxy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="k42me_bia"/><path class="apiw5qbyf"/><path class="apiw5qbyf"/><path class="t5p775f_c"/><path class="wj-sklbxy"/></g>`,
		"fallback": "kineticons:database-duotone",
	});
}

export default Component;
