import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kaneucc_s.css';
import '../../css/x/xd2okf5_r.css';
import '../../css/x/xcja4qb9i.css';
import '../../css/u/un9xd1qen.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kaneucc_s"/><path class="xd2okf5_r"/><path class="xcja4qb9i"/><path class="un9xd1qen"/></g>`,
		"fallback": "fmicon:textalign-left-twotone",
	});
}

export default Component;
