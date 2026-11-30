import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kdhzq9elx.css';
import '../../css/e/emd5ykbgi.css';
import '../../css/c/czbajl16t.css';
import '../../css/m/mz75cjjye.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="kdhzq9elx"/><path class="kdhzq9elx"/><path class="emd5ykbgi"/><path class="czbajl16t"/><path class="mz75cjjye"/></g>`,
		"fallback": "kineticons:folder-kanban-duotone",
	});
}

export default Component;
