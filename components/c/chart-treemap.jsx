import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pti0akbdb.css';
import '../../css/z/ztss3y4gc.css';
import '../../css/n/nota1tx4f.css';
import '../../css/b/b7thxjbep.css';
import '../../css/h/h3y0vub_i.css';
import '../../css/n/nezzs2hac.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pti0akbdb wm-k"/><path class="wm-k ztss3y4gc"/><path class="nota1tx4f wm-k"/><path class="b7thxjbep wm-k"/><path class="h3y0vub_i wm-shine"/><path class="nezzs2hac wm-a"/></g>`,
		"fallback": "withicons-anime:chart-treemap",
	});
}

export default Component;
