import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/t/t4zukubrc.css';
import '../../css/t/t4zjacc9g.css';
import '../../css/j/j9mu9qb8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="t4zukubrc"/><path class="t4zjacc9g"/><path class="j9mu9qb8f"/></g>`,
		"fallback": "fmicon:tree-twotone",
	});
}

export default Component;
