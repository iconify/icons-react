import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/m/mlfw0ve0f.css';
import '../../css/c/cst3_cb9p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="mlfw0ve0f"/><path class="cst3_cb9p wm-a"/></g>`,
		"fallback": "withicons:person-cycling-solid",
	});
}

export default Component;
