import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/erzf03bmv.css';
import '../../css/r/rqhwu4b-q.css';
import '../../css/l/laz6hpb4c.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="erzf03bmv"/><path class="rqhwu4b-q"/><path class="laz6hpb4c"/>`,
		"fallback": "flag:mf-1x1",
	});
}

export default Component;
