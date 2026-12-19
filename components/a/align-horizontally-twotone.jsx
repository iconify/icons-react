import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/yxbdsi_9z.css';
import '../../css/r/r1gz84bim.css';
import '../../css/a/aq95fzbto.css';
import '../../css/d/d5dcp4oso.css';
import '../../css/c/ccxd-8bdp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="yxbdsi_9z"/><path class="r1gz84bim"/><path class="aq95fzbto"/><path class="d5dcp4oso"/><path class="ccxd-8bdp"/></g>`,
		"fallback": "fmicon:align-horizontally-twotone",
	});
}

export default Component;
