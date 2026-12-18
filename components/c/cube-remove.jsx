import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/adm5quhcn.css';
import '../../css/s/sva1m0jvc.css';
import '../../css/x/xnkof9ozg.css';
import '../../css/y/y-f60w8df.css';
import '../../css/y/y7odncxif.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="adm5quhcn"/><path class="sva1m0jvc"/><path class="xnkof9ozg"/><path class="y-f60w8df"/><path class="y7odncxif"/></g>`,
		"fallback": "biskit:cube-remove",
	});
}

export default Component;
