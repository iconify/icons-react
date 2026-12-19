import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgj0knb3l.css';
import '../../css/s/sidjo67ae.css';
import '../../css/b/bvvxw0b7t.css';
import '../../css/e/ejg89inbh.css';
import '../../css/n/n-cg12b3q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="xgj0knb3l"/><path class="sidjo67ae"/><path class="bvvxw0b7t"/><path class="ejg89inbh"/><path class="n-cg12b3q"/></g>`,
		"fallback": "fmicon:brush-square-broken",
	});
}

export default Component;
