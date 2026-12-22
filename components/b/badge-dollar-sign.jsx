import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/v/vhoh_4b9d.css';
import '../../css/s/svvey2bfk.css';
import '../../css/n/n4_zmbc0l.css';
import '../../css/i/igkgbthqw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="vhoh_4b9d"/><path class="svvey2bfk"/><path class="n4_zmbc0l"/><path class="igkgbthqw"/></g>`,
		"fallback": "matita:badge-dollar-sign",
	});
}

export default Component;
