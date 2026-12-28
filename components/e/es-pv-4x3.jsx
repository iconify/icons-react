import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/z-bf3xbdx.css';
import '../../css/g/gga6m68da.css';
import '../../css/r/r4eg_743o.css';
import '../../css/z/zd4qyt5ck.css';
import '../../css/v/vbcw7lbed.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="z-bf3xbdx"/><path class="gga6m68da"/><path class="r4eg_743o"/><path class="zd4qyt5ck"/><path class="vbcw7lbed"/>`,
		"fallback": "flag:es-pv-4x3",
	});
}

export default Component;
