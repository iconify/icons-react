import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/bvkj9czsn.css';
import '../../css/z/zjih6ybdb.css';
import '../../css/x/xssu22y2f.css';
import '../../css/h/hflfh-v0e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="bvkj9czsn"/><path class="zjih6ybdb"/><path class="xssu22y2f"/><path class="hflfh-v0e"/></g>`,
		"fallback": "biskit:blockchain",
	});
}

export default Component;
