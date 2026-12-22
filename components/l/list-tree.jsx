import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xx0vye5gm.css';
import '../../css/f/fzniyrd-g.css';
import '../../css/a/a_y7txj-t.css';
import '../../css/q/qv3f_g9ac.css';
import '../../css/k/ktoa1kbqg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xx0vye5gm"/><path class="fzniyrd-g"/><path class="a_y7txj-t"/><path class="qv3f_g9ac"/><path class="ktoa1kbqg"/></g>`,
		"fallback": "matita:list-tree",
	});
}

export default Component;
