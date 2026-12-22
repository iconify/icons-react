import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/oangjvbox.css';
import '../../css/e/e67e4sbwh.css';
import '../../css/b/bs1r37dmp.css';
import '../../css/g/gdss81bou.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="oangjvbox"/><path class="e67e4sbwh"/><path class="bs1r37dmp"/><path class="gdss81bou"/></g>`,
		"fallback": "matita:battery-medium",
	});
}

export default Component;
