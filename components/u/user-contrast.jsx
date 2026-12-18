import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zr9vd4-ii.css';
import '../../css/y/yaww8xbhy.css';
import '../../css/x/xribvccct.css';
import '../../css/s/sdr5a9bse.css';
import '../../css/m/magp65b9i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="zr9vd4-ii"><path class="yaww8xbhy"/><path class="xribvccct"/></g><path class="sdr5a9bse"/><path class="magp65b9i"/>`,
		"fallback": "pikaicons:user-contrast",
	});
}

export default Component;
