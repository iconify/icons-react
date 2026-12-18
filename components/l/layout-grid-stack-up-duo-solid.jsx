import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/o/ouz873bhy.css';
import '../../css/y/y5jpn8nli.css';
import '../../css/h/hz6-6gb1q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="ouz873bhy"/><path class="y5jpn8nli"/></g><path class="hz6-6gb1q"/>`,
		"fallback": "pikaicons:layout-grid-stack-up-duo-solid",
	});
}

export default Component;
