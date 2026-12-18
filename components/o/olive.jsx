import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/no005mbng.css';
import '../../css/i/ipad7w7cn.css';
import '../../css/f/fodolabwq.css';
import '../../css/d/ds2fgwbpc.css';
import '../../css/x/xes1cybzc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="no005mbng"/><circle class="ipad7w7cn"/><circle class="fodolabwq"/><path class="ds2fgwbpc"/><circle class="xes1cybzc"/></g>`,
		"fallback": "nodo:olive",
	});
}

export default Component;
