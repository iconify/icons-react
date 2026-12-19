import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/u/ufter-yrf.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/f/filyedt1a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kaneucc_s"/><path class="ufter-yrf"/><path class="xcja4qb9i"/><path class="filyedt1a"/></g>`,
		"fallback": "fmicon:textalign-right-twotone",
	});
}

export default Component;
